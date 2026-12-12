import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { api } from '../api.js'
import EntryEditor from './EntryEditor.jsx'

export default function Dashboard({ onSignOut }) {
  const [catalog, setCatalog] = useState(null)
  const [editing, setEditing] = useState(null)
  const [formVersion, setFormVersion] = useState(0)
  const [filter, setFilter] = useState('')
  const [loadAttempt, setLoadAttempt] = useState(0)
  const [listError, setListError] = useState('')
  const [actionError, setActionError] = useState('')
  const [notice, setNotice] = useState('')
  const [pending, setPending] = useState(false)
  const { entries, options } = catalog ?? {}

  useEffect(() => {
    const controller = new AbortController()
    api('/admin/entries', { signal: controller.signal })
      .then((catalog) => {
        setCatalog(catalog)
        setListError('')
      })
      .catch((error) => {
        if (error.status === 401) onSignOut()
        else if (error.name !== 'AbortError') setListError(error.message)
      })
    return () => controller.abort()
  }, [loadAttempt, onSignOut])

  function chooseEntry(entry, focusEditor = Boolean(entry)) {
    setEditing(entry)
    setFormVersion((version) => version + 1)
    setActionError('')
    if (focusEditor) {
      requestAnimationFrame(() => {
        const editor = document.getElementById('entry-editor')
        editor?.scrollIntoView({ block: 'nearest' })
        editor?.querySelector('input[name="title"]').focus({ preventScroll: true })
      })
    }
  }

  async function runAction(action, onSuccess) {
    setActionError('')
    setNotice('')
    setPending(true)
    try {
      await action()
      onSuccess()
    } catch (error) {
      if (error.status === 401) onSignOut()
      else setActionError(error.message)
    } finally {
      setPending(false)
    }
  }

  async function save(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const attachment = form.get('attachment')
    if (attachment.size > options.maxAttachmentSize) {
      setActionError(`Attachments must be ${options.maxAttachmentSize / (1024 * 1024)} MB or smaller.`)
      return
    }
    if (!attachment.name) form.delete('attachment')
    if (editing) form.set('version', editing.version)

    await runAction(
      () => api(editing ? `/admin/entries/${editing.id}` : '/admin/entries', {
        method: editing ? 'PUT' : 'POST',
        body: form,
      }),
      () => {
        setNotice(editing ? 'Changes saved.' : 'Entry published.')
        if (filter) setFilter(form.get('type'))
        chooseEntry(null)
        setLoadAttempt((attempt) => attempt + 1)
      },
    )
  }

  async function remove(entry) {
    if (!window.confirm(`Delete “${entry.title}” from your public portfolio?`)) return
    await runAction(
      () => api(`/admin/entries/${entry.id}`, { method: 'DELETE', body: { version: entry.version } }),
      () => {
        if (editing?.id === entry.id) chooseEntry(null)
        setNotice('Entry deleted.')
        setLoadAttempt((attempt) => attempt + 1)
      },
    )
  }

  const visibleEntries = entries?.filter((entry) => !filter || filter === entry.type)

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl tracking-tight sm:text-5xl">Manage portfolio</h1>
        <div className="flex flex-wrap gap-2">
          <button className="button btn-primary min-[801px]:hidden" disabled={pending || !options} onClick={() => chooseEntry(null, true)}>Add an entry</button>
          <button className="button btn-secondary" disabled={pending} onClick={() => runAction(() => api('/admin/logout', { method: 'POST' }), onSignOut)}>Sign out</button>
        </div>
      </div>
      <div aria-live="polite" className="[&_p]:mb-3.5">
        {notice && <p role="status">{notice}</p>}
        {actionError && <p className="rounded-lg bg-red-50 px-3 py-2 text-red-800" role="alert">{actionError}</p>}
      </div>
      <div className="grid items-start gap-4 min-[801px]:grid-cols-[1.1fr_1fr]">
        <section className="rounded-2xl border border-line bg-white p-4 sm:p-6 min-w-0" aria-labelledby="entry-list-heading">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl" id="entry-list-heading">Published entries</h2>
            <button className="button btn-secondary min-h-9 px-2.5 py-1.5 text-xs" disabled={pending} onClick={() => {
              chooseEntry(null)
              setLoadAttempt((attempt) => attempt + 1)
            }}>Reload list</button>
          </div>
          <label className="my-3.5 max-w-60">Category
            <select value={filter} disabled={!options} onChange={(event) => setFilter(event.target.value)}>
              <option value="">All categories</option>
              {Object.entries(options?.entryTypes ?? {}).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          {listError && <p className="rounded-lg bg-red-50 px-3 py-2 text-red-800" role="alert">{listError}</p>}
          {!listError && !entries && <p role="status">Loading entries…</p>}
          {visibleEntries?.length === 0 && <p className="font-normal text-muted">No entries in this category.</p>}
          <ul className="grid gap-2">
            {visibleEntries?.map((entry) => (
              <li key={entry.id} className="grid items-center gap-1.5 rounded-lg border border-line bg-[#f7f8f4] p-2.5 min-[391px]:grid-cols-[minmax(0,1fr)_auto]">
                <div>
                  <span className="font-normal text-muted">{options.entryTypes[entry.type]}</span>
                  <h3>{entry.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button className="button btn-secondary min-h-9 px-2.5 py-1.5 text-xs" disabled={pending} onClick={() => chooseEntry(entry)} aria-label={`Edit ${entry.title}`}>Edit</button>
                  <button className="button border-red-200 text-red-800 hover:bg-red-50 min-h-9 px-2.5 py-1.5 text-xs" disabled={pending} onClick={() => remove(entry)} aria-label={`Delete ${entry.title}`}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </section>
        {options && <EntryEditor key={formVersion} entry={editing} options={options} pending={pending} onSubmit={save} onCancel={() => chooseEntry(null)} />}
      </div>
    </>
  )
}

Dashboard.propTypes = { onSignOut: PropTypes.func.isRequired }
