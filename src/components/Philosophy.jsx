import { useEffect, useRef } from 'react'
import RetroTerminal from './RetroTerminal'
import SpotlightHeading from './SpotlightHeading'

export default function Philosophy() {
  const section = useRef(null)

  useEffect(() => {
    const element = section.current
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    element.dataset.arcadeReveal = 'pending'
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .12) return

      if (element.dataset.arcadeReveal === 'pending') element.dataset.arcadeReveal = 'playing'
      observer.disconnect()
    }, { threshold: .12 })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  function showOnFocus(event) {
    const element = event.currentTarget
    if (element.dataset.arcadeReveal === 'pending') element.dataset.arcadeReveal = 'visible'
  }

  function finishReveal(event) {
    if (event.target === event.currentTarget) event.currentTarget.dataset.arcadeReveal = 'visible'
  }

  return (
    <section
      id="arcade"
      className="shell beyond-code"
      aria-labelledby="beyond-code-title"
      ref={section}
      onFocusCapture={showOnFocus}
      onAnimationEnd={finishReveal}
    >
      <header className="beyond-code-heading">
        <p className="eyebrow">05 / THE ARCADE</p>
        <SpotlightHeading className="section-title" id="beyond-code-title">Curiosity unlocked.</SpotlightHeading>
      </header>
      <RetroTerminal />
    </section>
  )
}
