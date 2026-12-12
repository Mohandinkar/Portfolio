import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="shell missing-page">
      <p className="eyebrow"><span className="status-dot" /> 404</p>
      <h1 className="section-title">Page not found<span>.</span></h1>
      <Link className="button button-primary" to="/">
        <ArrowLeft size={17} aria-hidden="true" /> Back to portfolio
      </Link>
    </main>
  )
}
