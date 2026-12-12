import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import ThemeToggle from './ThemeToggle'
import './Navbar.css'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Work' },
  { href: '#arcade', label: 'Arcade' },
]

function useActiveNavigation(header) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const sections = links.map(({ href }) => document.getElementById(href.slice(1))).filter(Boolean)
    let observer
    let activationY

    function updateActive() {
      const lastSection = sections.at(-1)
      const section = lastSection?.getBoundingClientRect().bottom > activationY
        ? sections.findLast((item) => item.getBoundingClientRect().top <= activationY)
        : null
      setActive(section ? `#${section.id}` : null)
    }

    function observeSections() {
      observer?.disconnect()
      activationY = Math.max(1, Math.min(window.innerHeight, header.current.offsetHeight + 40))
      updateActive()

      if ('IntersectionObserver' in window) {
        const bottom = window.innerHeight - activationY
        observer = new IntersectionObserver(updateActive, {
          rootMargin: `-${activationY}px 0px -${bottom}px 0px`,
        })
        sections.forEach((section) => observer.observe(section))
      }
    }

    observeSections()
    window.addEventListener('resize', observeSections)
    if (!observer) window.addEventListener('scroll', updateActive, { passive: true })

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', observeSections)
      window.removeEventListener('scroll', updateActive)
    }
  }, [header])

  return active
}

function useIndicatorPosition(nav, selected) {
  const previous = useRef(null)

  useLayoutEffect(() => {
    const container = nav.current
    container.toggleAttribute('data-morph', Boolean(previous.current && selected))
    previous.current = selected
    const link = [...container.querySelectorAll('a')].find((item) => item.hash === selected)
    if (!link) return

    function measure() {
      if (!link.offsetWidth) return
      container.style.setProperty('--indicator-x', `${link.offsetLeft}px`)
      container.style.setProperty('--indicator-width', `${link.offsetWidth}px`)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    container.querySelectorAll('a').forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [nav, selected])
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hovered, setHovered] = useState(null)
  const header = useRef(null)
  const nav = useRef(null)
  const menuButton = useRef(null)
  const firstLink = useRef(null)
  const active = useActiveNavigation(header)
  const selected = hovered ?? active
  useIndicatorPosition(nav, selected)

  useEffect(() => {
    if (menuOpen) firstLink.current?.focus()
  }, [menuOpen])

  function handleEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false)
      menuButton.current.focus()
    }
  }

  return (
    <header className="intro-header" ref={header} onKeyDown={handleEscape}>
      <div className="intro-container header-inner">
        <a className="wordmark" href="#hero" aria-label="Mohan Dinkar" onClick={() => setMenuOpen(false)}>
          MD.
        </a>
        <nav
          id="site-nav"
          className={menuOpen ? 'site-nav is-open' : 'site-nav'}
          aria-label="Main navigation"
          ref={nav}
          onPointerLeave={() => setHovered(null)}
        >
          <span className="nav-indicator" data-visible={Boolean(selected)} aria-hidden="true" />
          {links.map(({ href, label }, index) => (
            <a
              key={href}
              href={href}
              ref={index === 0 ? firstLink : null}
              aria-current={active === href ? 'location' : undefined}
              data-highlighted={selected === href}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setHovered(href)
              }}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="button header-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            Let’s talk <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <ThemeToggle />
          <button
            className="icon-button menu-button"
            type="button"
            ref={menuButton}
            aria-controls="site-nav"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}
