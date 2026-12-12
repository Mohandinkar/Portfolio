import { ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="shell closing-footer">
      <div>
        <p>© {new Date().getFullYear()} Mohan Dinkar</p>
        <p className="closing-footer-credit">DESIGNED &amp; BUILT BY MOHAN.</p>
      </div>
      <a href="#hero">
        BACK TO TOP <ArrowUp size={14} aria-hidden="true" />
      </a>
    </footer>
  )
}
