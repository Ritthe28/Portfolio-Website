import PropTypes from 'prop-types'

const entryShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  description: PropTypes.string,
  organization: PropTypes.string,
  date: PropTypes.string,
  link: PropTypes.string,
  media: PropTypes.shape({ kind: PropTypes.string, url: PropTypes.string }),
})

const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' })
const credentialLabels = { achievement: 'Achievement', certificate: 'Certificate' }

function EntryCard({ entry }) {
  const { type, title, organization, date, description, link, media } = entry
  const webLabel = type === 'project' && /^https?:\/\/github\.com\//i.test(link) ? 'View code' : 'Visit website'
  const category = organization || credentialLabels[type]

  const isExperience = type === 'experience'

  return (
    <article className={`overflow-hidden rounded-2xl border border-line bg-white ${isExperience ? 'flex max-w-[360px] items-start gap-2.5 p-2' : ''}`}>
      {media?.kind === 'image' && (
        <a className="block focus-visible:outline-offset-[-4px]" href={media.url} target="_blank" rel="noreferrer" aria-label={`Open image for ${title}`}>
          <img className={isExperience ? 'h-11 w-12 object-contain' : 'aspect-[16/10] w-full bg-[#eef0e9] object-contain p-3'} src={media.url} alt={title} loading="lazy" />
        </a>
      )}
      <div className={isExperience ? 'min-w-0 px-1 py-1 text-sm' : 'p-5'}>
        {(category || date) && (
          <div className="flex flex-wrap gap-x-2.5 gap-y-0.5 text-xs font-bold text-muted">
            {category && <span>{category}</span>}
            {date && <time dateTime={date}>{dateFormat.format(new Date(date))}</time>}
          </div>
        )}
        <h3 className={isExperience ? 'text-sm' : 'text-xl'}>{title}</h3>
        {description && <p className="mt-2 whitespace-pre-wrap text-muted">{description}</p>}
        {(link || media?.kind === 'pdf') && (
          <div className="mt-3 flex flex-wrap gap-3 text-sm font-bold text-pine [&_a]:underline [&_a]:underline-offset-2">
            {link && <a href={link} target="_blank" rel="noreferrer">{webLabel} <span aria-hidden="true">↗</span></a>}
            {media?.kind === 'pdf' && <a href={media.url} target="_blank" rel="noreferrer">View PDF <span aria-hidden="true">↗</span></a>}
          </div>
        )}
      </div>
    </article>
  )
}

EntryCard.propTypes = { entry: entryShape.isRequired }

export default function Entries({ entries }) {
  const projects = entries.filter(({ type }) => type === 'project')
  const experiences = entries.filter(({ type }) => type === 'experience')
  const credentials = entries.filter(({ type }) => type === 'achievement' || type === 'certificate')

  return (
    <>
      {experiences.length > 0 && (
        <section className="border-b border-line bg-white" aria-labelledby="experience-heading">
          <div className="page-width grid items-start gap-3 py-5 md:grid-cols-[128px_1fr] md:gap-4">
            <h2 id="experience-heading" className="eyebrow">Worked with</h2>
            <div className="flex flex-wrap gap-2.5">{experiences.map((entry) => <EntryCard key={entry.id} entry={entry} />)}</div>
          </div>
        </section>
      )}

      <section className="page-width py-12 lg:py-20" id="Projects">
        <h2 className="mb-6 text-3xl tracking-tight sm:text-5xl">Selected projects</h2>
        {projects.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{projects.map((entry) => <EntryCard key={entry.id} entry={entry} />)}</div>
        ) : <p className="text-muted">No projects have been published yet.</p>}
      </section>

      <section className="border-y border-line bg-[#eff2eb]" id="Credentials">
        <div className="page-width py-12 lg:py-20">
          <h2 className="mb-6 text-3xl tracking-tight sm:text-5xl">Achievements &amp; certificates</h2>
          {credentials.length ? (
            <div className="grid gap-5 sm:grid-cols-2">{credentials.map((entry) => <EntryCard key={entry.id} entry={entry} />)}</div>
          ) : <p className="text-muted">No achievements or certificates have been published yet.</p>}
        </div>
      </section>
    </>
  )
}

Entries.propTypes = { entries: PropTypes.arrayOf(entryShape).isRequired }
