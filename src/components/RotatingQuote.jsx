import { useEffect, useState } from 'react'

const rotationInterval = 6000

export default function RotatingQuote({ quotes }) {
  const [rotation, setRotation] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const activeIndex = rotation % quotes.length
  const previousIndex = (rotation - 1) % quotes.length

  useEffect(() => {
    if (hovered || focused || quotes.length < 2) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer

    function updateTimer() {
      window.clearInterval(timer)
      if (!motion.matches) {
        timer = window.setInterval(() => setRotation((value) => value + 1), rotationInterval)
      }
    }

    updateTimer()
    motion.addEventListener('change', updateTimer)
    return () => {
      window.clearInterval(timer)
      motion.removeEventListener('change', updateTimer)
    }
  }, [hovered, focused, quotes.length])

  return (
    <div
      className="hero-quote rotating-quote"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHovered(true)
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
      }}
    >
      {quotes.map(({ text, author, source }, index) => {
        const active = index === activeIndex
        const outgoing = rotation > 0 && index === previousIndex
        const phase = active ? (rotation === 0 ? 'initial' : 'entering') : outgoing ? 'leaving' : 'hidden'

        return (
          <figure
            className="rotating-quote-entry"
            data-phase={phase}
            aria-hidden={!active}
            key={text}
          >
            <blockquote cite={source}>“{text}”</blockquote>
            <figcaption>
              <a
                href={source}
                target="_blank"
                rel="noreferrer"
                tabIndex={active ? undefined : -1}
                aria-label={`— ${author}, official Naruto source (opens in a new tab)`}
              >
                — {author}
              </a>
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}
