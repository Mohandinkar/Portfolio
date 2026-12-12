import { useEffect, useRef } from 'react'
import './SpotlightHeading.css'

const spotlightMotion = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

function approach(current, target, progress) {
  return Math.abs(target - current) < .2 ? target : current + (target - current) * progress
}

export default function SpotlightHeading({ id, className, children }) {
  const heading = useRef(null)

  useEffect(() => {
    const element = heading.current
    const motion = window.matchMedia(spotlightMotion)
    let frame = null
    let previousTime
    let x = 0
    let y = 0
    let radius = 0
    let targetX = 0
    let targetY = 0
    let targetRadius = 0

    function paint(time) {
      const elapsed = previousTime === undefined ? 16 : time - previousTime
      x = approach(x, targetX, 1 - Math.exp(-elapsed / 48))
      y = approach(y, targetY, 1 - Math.exp(-elapsed / 48))
      radius = approach(radius, targetRadius, 1 - Math.exp(-elapsed / 64))

      element.style.setProperty('--spotlight-x', `${x}px`)
      element.style.setProperty('--spotlight-y', `${y}px`)
      element.style.setProperty('--spotlight-radius', `${radius}px`)

      const moving = x !== targetX || y !== targetY || radius !== targetRadius
      frame = moving ? window.requestAnimationFrame(paint) : null
      previousTime = moving ? time : undefined
    }

    function schedulePaint() {
      if (frame === null) frame = window.requestAnimationFrame(paint)
    }

    function track(event) {
      if (!motion.matches || event.pointerType !== 'mouse') return

      const { left, top, width } = element.getBoundingClientRect()
      targetX = event.clientX - left
      targetY = event.clientY - top
      targetRadius = Math.max(70, Math.min(width * .12, 100))

      if (radius === 0) {
        x = targetX
        y = targetY
      }

      schedulePaint()
    }

    function hide() {
      if (!radius && frame === null) return
      targetRadius = 0
      schedulePaint()
    }

    function reset() {
      if (frame !== null) window.cancelAnimationFrame(frame)
      frame = null
      previousTime = undefined
      radius = targetRadius = 0
      element.style.removeProperty('--spotlight-radius')
      element.style.removeProperty('--spotlight-x')
      element.style.removeProperty('--spotlight-y')
    }

    element.addEventListener('pointerenter', track)
    element.addEventListener('pointermove', track)
    element.addEventListener('pointerleave', hide)
    element.addEventListener('pointercancel', hide)
    motion.addEventListener('change', reset)

    return () => {
      reset()
      element.removeEventListener('pointerenter', track)
      element.removeEventListener('pointermove', track)
      element.removeEventListener('pointerleave', hide)
      element.removeEventListener('pointercancel', hide)
      motion.removeEventListener('change', reset)
    }
  }, [])

  return (
    <h2 id={id} className={className ? `spotlight-heading ${className}` : 'spotlight-heading'} ref={heading}>
      {children}
      <span className="spotlight-heading-fill" aria-hidden="true">{children}</span>
    </h2>
  )
}
