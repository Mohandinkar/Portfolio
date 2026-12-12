import { useEffect, useRef } from 'react'
import { themeTransitionStart } from '../lib/themeEvents'

const layerNames = ['background', 'sun', 'clouds', 'portrait']
const themes = ['dark', 'light']

// Each theme needs four full-frame transparent or opaque layers in the original alignment.
// The base and sun need the artwork beneath any moving foreground clouds reconstructed.
export default function PortraitParallax({ layers, frame }) {
  const scene = useRef(null)
  const complete = themes.every((theme) => layerNames.every((layer) => layers[theme]?.[layer]))

  useEffect(() => {
    if (!complete || !window.IntersectionObserver) return

    const surface = frame.current
    const overlay = scene.current
    const interaction = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let request
    let loaded = false
    let cancelled = false
    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0

    function reset() {
      cancelAnimationFrame(request)
      request = undefined
      x = y = targetX = targetY = 0
      overlay.hidden = true
      overlay.style.removeProperty('--portrait-x')
      overlay.style.removeProperty('--portrait-y')
    }

    function draw() {
      request = undefined
      x += (targetX - x) * .15
      y += (targetY - y) * .15

      if (targetX === 0 && targetY === 0 && Math.hypot(x, y) < .003) {
        reset()
        return
      }

      overlay.hidden = false
      overlay.style.setProperty('--portrait-x', x)
      overlay.style.setProperty('--portrait-y', y)

      if (Math.hypot(targetX - x, targetY - y) > .003) request = requestAnimationFrame(draw)
    }

    function move(event) {
      const root = document.documentElement
      if (!loaded || !interaction.matches || event.pointerType !== 'mouse' ||
          surface.dataset.assembly !== 'done' || root.hasAttribute('data-theme-reveal') ||
          root.hasAttribute('data-theme-artwork-fade')) return

      const { left, top, width, height } = surface.getBoundingClientRect()
      targetX = 2 * (event.clientX - left) / width - 1
      targetY = 2 * (event.clientY - top) / height - 1
      request ??= requestAnimationFrame(draw)
    }

    function release() {
      if (overlay.hidden) return
      targetX = targetY = 0
      request ??= requestAnimationFrame(draw)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) reset()
    })
    observer.observe(surface)
    surface.addEventListener('pointermove', move)
    surface.addEventListener('pointerleave', release)
    interaction.addEventListener('change', reset)
    document.addEventListener(themeTransitionStart, reset)

    Promise.all([...overlay.querySelectorAll('img')].map((image) => image.decode())).then(() => {
      if (!cancelled) loaded = true
    }, reset)

    return () => {
      cancelled = true
      observer.disconnect()
      surface.removeEventListener('pointermove', move)
      surface.removeEventListener('pointerleave', release)
      interaction.removeEventListener('change', reset)
      document.removeEventListener(themeTransitionStart, reset)
      reset()
    }
  }, [complete, frame, layers])

  if (!complete) return null

  return (
    <div className="portrait-parallax" ref={scene} aria-hidden="true" hidden>
      {themes.map((theme) => (
        <div key={theme} data-parallax-theme={theme}>
          {layerNames.map((name) => (
            <img key={name} alt="" src={layers[theme][name]} data-parallax-layer={name} />
          ))}
        </div>
      ))}
    </div>
  )
}
