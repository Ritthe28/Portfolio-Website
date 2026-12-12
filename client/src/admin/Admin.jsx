import { useCallback, useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { api } from '../api.js'
import Dashboard from './Dashboard.jsx'

function Login({ onSignIn }) {
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function signIn(event) {
    event.preventDefault()
    const password = new FormData(event.currentTarget).get('password')
    setError('')
    setPending(true)
    try {
      await api('/admin/login', { method: 'POST', body: { password } })
      onSignIn()
    } catch (error) {
      setError(error.message)
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="rounded-2xl border border-line bg-white p-4 sm:p-6 mx-auto mt-9 grid max-w-[420px] justify-items-start gap-5 [&_label]:w-full" onSubmit={signIn}>
      <h1 className="text-3xl tracking-tight sm:text-4xl">Portfolio sign-in</h1>
      <label>Admin password<input name="password" type="password" autoComplete="current-password" maxLength={256} required /></label>
      <button className="button btn-primary" disabled={pending}>{pending ? 'Signing in…' : 'Sign in'}</button>
      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-red-800" role="alert">{error}</p>}
    </form>
  )
}

Login.propTypes = { onSignIn: PropTypes.func.isRequired }

export default function Admin() {
  const [phase, setPhase] = useState('loading')
  const [problem, setProblem] = useState('')
  const [attempt, setAttempt] = useState(0)
  const showSignIn = useCallback(() => setPhase('signed-out'), [])

  useEffect(() => {
    document.title = 'Portfolio Admin | Rohit Ritthe'
    const controller = new AbortController()
    api('/admin/session', { signal: controller.signal })
      .then(() => setPhase('signed-in'))
      .catch((error) => {
        if (error.name === 'AbortError') return
        if (error.status === 401) {
          setPhase('signed-out')
        } else {
          setProblem(error.message)
          setPhase('error')
        }
      })
    return () => controller.abort()
  }, [attempt])

  return (
    <>
      <header className="site-header">
        <div className="page-width flex min-h-[60px] items-center justify-between gap-2.5 sm:min-h-[74px] sm:gap-4">
          <a href="/" className="brand"><span className="brand-mark" aria-hidden="true">RR</span> Portfolio admin</a>
          <a href="/" className="text-sm font-bold hover:underline">Public portfolio <span aria-hidden="true">↗</span></a>
        </div>
      </header>
      <main className="page-width pt-10 pb-16">
        {phase === 'loading' && <p role="status">Checking your session…</p>}
        {phase === 'error' && (
          <div className="rounded-2xl border border-line bg-white p-4 sm:p-6 mx-auto mt-9 grid max-w-[420px] justify-items-start gap-5 [&_label]:w-full">
            <h1 className="text-3xl tracking-tight sm:text-4xl">Portfolio admin</h1>
            <p className="rounded-lg bg-red-50 px-3 py-2 text-red-800" role="alert">{problem}</p>
            <button className="button btn-secondary" onClick={() => { setPhase('loading'); setAttempt(attempt + 1) }}>Try again</button>
          </div>
        )}
        {phase === 'signed-out' && <Login onSignIn={() => setPhase('signed-in')} />}
        {phase === 'signed-in' && <Dashboard onSignOut={showSignIn} />}
      </main>
    </>
  )
}
