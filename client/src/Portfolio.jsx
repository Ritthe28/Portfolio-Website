import { useEffect, useState } from 'react'
import { api } from './api.js'
import Navbar from './component/Navbar.jsx'
import FirstSection from './component/FirstSection.jsx'
import Entries from './component/Entries.jsx'
import Contact from './component/Contact.jsx'

export default function Portfolio() {
  const [entries, setEntries] = useState(null)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    api('/entries', { signal: controller.signal })
      .then(({ entries }) => setEntries(entries))
      .catch((error) => {
        if (error.name !== 'AbortError') setError(true)
      })
    return () => controller.abort()
  }, [attempt])

  useEffect(() => {
    if (entries && ['#Projects', '#Credentials'].includes(window.location.hash)) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    }
  }, [entries])

  return (
    <>
      <Navbar />
      <main>
        <FirstSection />
        {entries ? <Entries entries={entries} /> : (
          <section id="Projects" className="page-width space-y-3 py-12" aria-live="polite">
            <span id="Credentials" />
            {error ? (
              <>
                <p>Portfolio entries are temporarily unavailable.</p>
                <button className="button btn-secondary" onClick={() => { setError(false); setAttempt(attempt + 1) }}>Try again</button>
              </>
            ) : <p>Loading portfolio entries…</p>}
          </section>
        )}
        <Contact />
      </main>
      <footer className="border-t border-line">
        <div className="page-width flex min-h-[60px] items-center justify-between gap-2.5 sm:min-h-[74px] sm:gap-4">
          <a className="brand" href="#Home"><span className="brand-mark" aria-hidden="true">RR</span> Rohit Ritthe</a>
          <div className="flex items-center gap-3 text-xs font-semibold sm:gap-8 sm:text-sm [&_a:hover]:underline">
            <a href="https://github.com/Ritthe28" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/rohit-ritthe-332043245/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </>
  )
}
