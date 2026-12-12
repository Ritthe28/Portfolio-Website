import { v2 as cloudinary } from 'cloudinary'
import { fileTypeFromBuffer } from 'file-type'
import { attachmentTypes } from '../config/portfolio.js'
import { HttpError } from '../http.js'

function mediaClient() {
  const credentials = URL.parse(process.env.CLOUDINARY_URL ?? '')
  if (credentials?.protocol !== 'cloudinary:' || !credentials.hostname || !credentials.username || !credentials.password) {
    throw new HttpError(503, 'Set a valid Cloudinary environment URL to enable uploads.')
  }
  cloudinary.config({
    cloud_name: credentials.hostname,
    api_key: decodeURIComponent(credentials.username),
    api_secret: decodeURIComponent(credentials.password),
    secure: true,
  })
  return cloudinary
}

export async function uploadMedia(file) {
  const detected = await fileTypeFromBuffer(file.buffer).catch(() => undefined)
  if (!detected || !attachmentTypes.includes(detected.mime)) {
    throw new HttpError(400, 'Choose a valid JPG, PNG, WebP, or PDF attachment.')
  }

  const client = mediaClient()
  try {
    const asset = await new Promise((resolve, reject) => {
      const stream = client.uploader.upload_stream({
        folder: 'portfolio',
        resource_type: 'image',
        allowed_formats: ['jpg', 'png', 'webp', 'pdf'],
        timeout: 15000,
        disable_promise: true,
      }, (error, result) => error ? reject(error) : resolve(result))
      stream.on('error', reject).end(file.buffer)
    })
    return { kind: detected.mime === 'application/pdf' ? 'pdf' : 'image', url: asset.secure_url, publicId: asset.public_id }
  } catch (error) {
    const status = error.http_code ?? error.code ?? error.name
    console.error('Cloudinary upload failed', status)
    if (Number(status) === 401) {
      throw new HttpError(502, 'Cloudinary rejected the upload credentials. Check that CLOUDINARY_URL uses an active API key and secret from the same product environment as the cloud name.')
    }
    throw new HttpError(502, 'The attachment could not be uploaded. Try again.')
  }
}

export async function removeMedia(media) {
  if (!media?.publicId) return
  try {
    const result = await mediaClient().uploader.destroy(media.publicId, { invalidate: true, timeout: 10000 })
    if (!['ok', 'not found'].includes(result.result)) throw new Error('Unexpected Cloudinary deletion result')
  } catch {
    console.error('Could not remove Cloudinary asset', media.publicId)
  }
}
