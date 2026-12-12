import PropTypes from 'prop-types'

export default function EntryEditor({ entry, options, pending, onSubmit, onCancel }) {
  const { attachmentTypes, entryTypes, maxAttachmentSize } = options
  return (
    <section className="rounded-2xl border border-line bg-white p-4 sm:p-6 min-w-0 scroll-mt-24" id="entry-editor" aria-labelledby="editor-heading">
      <h2 className="text-xl" id="editor-heading">{entry ? 'Edit entry' : 'Add an entry'}</h2>
      <form onSubmit={onSubmit}>
        <fieldset className="mt-4 grid gap-3.5" disabled={pending}>
          <div className="grid gap-3 min-[401px]:grid-cols-2">
            <label>Category
              <select name="type" defaultValue={entry?.type || 'achievement'}>
                {Object.entries(entryTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <label>Date <span className="font-normal text-muted">(optional)</span><input name="date" type="date" defaultValue={entry?.date} /></label>
          </div>
          <label>Title <input name="title" required maxLength={120} defaultValue={entry?.title} /></label>
          <label>Organization <span className="font-normal text-muted">(optional)</span><input name="organization" maxLength={120} defaultValue={entry?.organization} /></label>
          <label>Description <span className="font-normal text-muted">(optional)</span><textarea name="description" rows="4" maxLength={2000} defaultValue={entry?.description} /></label>
          <label>Website or verification link <span className="font-normal text-muted">(optional)</span><input name="link" type="url" maxLength={500} placeholder="https://" defaultValue={entry?.link} /></label>
          <label>Attachment <span className="font-normal text-muted">(optional)</span>
            <input name="attachment" type="file" accept={attachmentTypes.join(',')} aria-describedby="attachment-formats" />
          </label>
          <p className="font-normal text-muted -mt-1.5 text-xs" id="attachment-formats">JPG, PNG, WebP, or PDF up to {maxAttachmentSize / (1024 * 1024)} MB.</p>
          {entry?.media && (
            <div className="grid gap-1.5 text-sm [&_a]:text-pine [&_a]:underline [&_input]:mr-1">
              <a href={entry.media.url} target="_blank" rel="noreferrer">View current attachment ↗</a>
              <label><input name="removeMedia" type="checkbox" value="true" /> Remove attachment</label>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <button className="button btn-primary">{pending ? 'Working…' : entry ? 'Save changes' : 'Publish entry'}</button>
            {entry && <button type="button" className="button btn-secondary" onClick={onCancel}>Cancel</button>}
          </div>
        </fieldset>
      </form>
    </section>
  )
}

EntryEditor.propTypes = {
  entry: PropTypes.shape({
    type: PropTypes.string,
    date: PropTypes.string,
    title: PropTypes.string,
    organization: PropTypes.string,
    description: PropTypes.string,
    link: PropTypes.string,
    media: PropTypes.shape({ url: PropTypes.string.isRequired }),
  }),
  options: PropTypes.shape({
    attachmentTypes: PropTypes.arrayOf(PropTypes.string).isRequired,
    entryTypes: PropTypes.objectOf(PropTypes.string).isRequired,
    maxAttachmentSize: PropTypes.number.isRequired,
  }).isRequired,
  pending: PropTypes.bool.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
}
