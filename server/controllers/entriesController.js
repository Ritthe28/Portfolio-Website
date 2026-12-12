import mongoose from 'mongoose'
import { prepareEntries } from '../config/database.js'
import { attachmentTypes, entryTypes, maxAttachmentSize, starterEntries } from '../config/portfolio.js'
import { HttpError } from '../http.js'
import { Entry } from '../models/Entry.js'
import { removeMedia, uploadMedia } from '../services/media.js'

function entryFields(body) {
  const fields = {}
  for (const [name, limit] of Object.entries({ type: 20, title: 120, organization: 120, description: 2000, date: 10, link: 500 })) {
    const value = body?.[name] ?? ''
    if (typeof value !== 'string' || value.trim().length > limit) {
      throw new HttpError(400, `Enter a valid ${name} of up to ${limit} characters.`)
    }
    fields[name] = value.trim()
  }

  if (!Object.hasOwn(entryTypes, fields.type) || !fields.title) {
    throw new HttpError(400, 'Choose a category and enter a title.')
  }
  if (fields.date) {
    const date = new Date(fields.date)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fields.date) || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== fields.date) {
      throw new HttpError(400, 'Enter a valid date.')
    }
  }
  if (fields.link) {
    const url = URL.parse(fields.link)
    if (!url || !['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
      throw new HttpError(400, 'Enter a valid website address starting with http:// or https://.')
    }
    fields.link = url.href
    if (fields.link.length > 500) throw new HttpError(400, 'Enter a shorter website address.')
  }
  return fields
}

function presentEntry(entry, includeVersion = false) {
  const { _id, type, title, organization, description, date, link, media, __v } = entry
  return {
    id: String(_id), type, title, organization, description, date, link,
    media: media ? { kind: media.kind, url: media.url } : null,
    ...(includeVersion && { version: __v }),
  }
}

async function findEntries(includeVersion) {
  await prepareEntries()
  const entries = await Entry.find({ deletedAt: null }).sort({ date: -1, createdAt: -1, _id: -1 }).lean()
  return entries.map((entry) => presentEntry(entry, includeVersion))
}

export async function listPublicEntries(_req, res) {
  if (!process.env.MONGODB_URI) return res.json({ entries: starterEntries })
  res.json({ entries: await findEntries(false) })
}

export async function listAdminEntries(_req, res) {
  res.json({
    entries: await findEntries(true),
    options: { entryTypes, attachmentTypes, maxAttachmentSize },
  })
}

async function findEditableEntry(req) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) throw new HttpError(404, 'Entry not found.')
  const version = req.body?.version
  if (!/^\d+$/.test(String(version)) || !Number.isSafeInteger(Number(version))) {
    throw new HttpError(400, 'The entry version is required. Reload the dashboard.')
  }

  await prepareEntries()
  const entry = await Entry.findOne({ _id: req.params.id, deletedAt: null })
  if (!entry) throw new HttpError(404, 'Entry not found. Reload the dashboard.')
  if (entry.__v !== Number(version)) throw new HttpError(409, 'This entry changed. Reload the dashboard and reapply your edits.')
  return entry
}

async function saveEntry(entry, uploadedMedia) {
  try {
    await entry.save()
  } catch (error) {
    if (['VersionError', 'DocumentNotFoundError', 'ValidationError'].includes(error.name)) {
      await removeMedia(uploadedMedia)
    } else if (uploadedMedia) {
      // A failed connection can leave the outcome of the write unknown.
      console.error('Check whether this uploaded asset is referenced before removing it', uploadedMedia.publicId)
    }
    throw error
  }
}

export async function createEntry(req, res) {
  const fields = entryFields(req.body)
  await prepareEntries()
  const media = req.file ? await uploadMedia(req.file) : null
  const entry = new Entry({ ...fields, media })
  await saveEntry(entry, media)
  res.status(201).json({ entry: presentEntry(entry, true) })
}

export async function updateEntry(req, res) {
  const fields = entryFields(req.body)
  const entry = await findEditableEntry(req)
  const previousMedia = entry.media
  const media = req.file ? await uploadMedia(req.file) : null
  const changeMedia = media || req.body.removeMedia === 'true'

  entry.set(fields)
  if (changeMedia) entry.media = media
  entry.increment()
  await saveEntry(entry, media)
  if (changeMedia) await removeMedia(previousMedia)
  res.json({ entry: presentEntry(entry, true) })
}

export async function deleteEntry(req, res) {
  const entry = await findEditableEntry(req)
  const media = entry.media
  entry.deletedAt = new Date()
  entry.media = null
  await saveEntry(entry)
  await removeMedia(media)
  res.status(204).end()
}
