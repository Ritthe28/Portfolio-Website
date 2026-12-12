import { lazy, Suspense } from 'react'
import Portfolio from './Portfolio.jsx'

const Admin = lazy(() => import('./admin/Admin.jsx'))

export default function App() {
  if (window.location.pathname.replace(/\/$/, '') === '/admin') {
    return <Suspense fallback={<main className="page-width space-y-3 py-12">Loading dashboard…</main>}><Admin /></Suspense>
  }
  return <Portfolio />
}
