import { createElement, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { FaLinkedinIn } from 'react-icons/fa'
import { SiGithub, SiLeetcode, SiX } from 'react-icons/si'
import './Contact.css'

const email = 'mohandinkar75@gmail.com'
const emailLink = `mailto:${email}`
const gmailComposeUrl = `https://mail.google.com/mail/?${new URLSearchParams({
  view: 'cm',
  fs: '1',
  to: email,
  su: "Let's Connect!",
  body: 'Hi Mohan,\n\nI came across your portfolio and would love to connect with you.',
})}`
const profiles = [
  { name: 'GitHub', url: 'https://github.com/Mohandinkar', icon: SiGithub },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/mohan-dinkar-1639b1272', icon: FaLinkedinIn },
  { name: 'LeetCode', url: 'https://leetcode.com/u/Mohan_Dinkar/', icon: SiLeetcode },
  { name: 'X / Twitter', url: 'https://x.com/Mohan_2502', icon: SiX },
]

function CopyEmail() {
  const [status, setStatus] = useState('')
  const timeout = useRef(null)
  const mounted = useRef(false)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      window.clearTimeout(timeout.current)
    }
  }, [])

  async function copy() {
    let result
    try {
      await navigator.clipboard.writeText(email)
      result = 'Copied!'
    } catch {
      result = 'Select the address to copy it.'
    }

    if (!mounted.current) return
    window.clearTimeout(timeout.current)
    setStatus(result)
    timeout.current = window.setTimeout(() => setStatus(''), 2000)
  }

  return (
    <div className="closing-email">
      <div className="closing-email-line">
        <a className="closing-email-link" href={emailLink}>{email}</a>
        <button type="button" className="closing-copy" aria-label="Copy email address" data-copied={status === 'Copied!'} onClick={copy}>
          <Copy className="closing-copy-default" size={16} aria-hidden="true" />
          <Check className="closing-copy-done" size={16} aria-hidden="true" />
        </button>
      </div>
      <p className="closing-copy-status" role="status">{status}</p>
    </div>
  )
}

function SocialLinks() {
  return (
    <nav className="closing-socials" aria-label="Social profiles" data-closing-reveal>
      <ul>
        {profiles.map(({ name, url, icon }, index) => (
          <li key={name} style={{ '--social-delay': `${index * 55}ms` }}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {createElement(icon, { className: 'closing-social-icon', 'aria-hidden': true })}
              <span>{name}</span>
              <ArrowUpRight className="closing-social-arrow" size={15} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Contact() {
  const section = useRef(null)

  useEffect(() => {
    const element = section.current
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.dataset.visible = ''
        observer.unobserve(target)
      }
    }, { threshold: .12 })

    element.dataset.animate = ''
    element.querySelectorAll('[data-closing-reveal]').forEach((item) => observer.observe(item))
    return () => {
      observer.disconnect()
      delete element.dataset.animate
    }
  }, [])

  return (
    <section id="contact" className="shell closing-contact" aria-labelledby="contact-title" ref={section}>
      <div className="closing-intro" data-closing-reveal>
        <p className="eyebrow">06 / The Next Chapter</p>
        <h2 id="contact-title" className="closing-title">
          <span className="closing-line"><span>LET'S</span></span>{' '}
          <span className="closing-line closing-accent">
            <span className="closing-word-mask">
              <span className="closing-word-track">
                <span>CONNECT.</span>
                <span className="closing-word-alternate" aria-hidden="true">CREATE.</span>
              </span>
            </span>
          </span>
        </h2>

        <div className="closing-contact-row">
          <div className="closing-contact-copy">
            <p>Good conversations lead to great things. Let's build something meaningful together.</p>
            <CopyEmail />
          </div>
          <a
            className="closing-email-cta"
            href={gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Compose an email in Gmail (opens in a new tab)"
          >
            <ArrowUpRight aria-hidden="true" strokeWidth={1.7} />
          </a>
        </div>
      </div>
      <SocialLinks />
    </section>
  )
}
