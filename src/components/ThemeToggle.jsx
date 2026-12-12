import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Moon, Sun } from 'lucide-react'
import { themeTransitionStart } from '../lib/themeEvents'

function applyTheme(isDark) {
  document.documentElement.classList.toggle('dark', isDark)
  try {
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  } catch {
    // The current page can still switch themes without storage.
  }
}

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'))
  const [switched, setSwitched] = useState(false)
  const transitionRunning = useRef(false)

  async function toggleTheme(event) {
    if (transitionRunning.current) return

    const nextIsDark = !isDark
    function updateTheme() {
      applyTheme(nextIsDark)
      setIsDark(nextIsDark)
      setSwitched(true)
    }

    const root = document.documentElement
    const button = event.currentTarget
    transitionRunning.current = true

    try {
      const artwork = [...document.querySelectorAll('img[data-theme-artwork]')]
      const decoded = await Promise.allSettled(artwork.map((image) => image.decode()))
      artwork.forEach((image, index) => {
        image.toggleAttribute('data-unavailable', decoded[index].status === 'rejected')
      })

      document.dispatchEvent(new Event(themeTransitionStart))

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        updateTheme()
        return
      }

      if (!document.startViewTransition) {
        const lightArtwork = artwork.find((image) => image.dataset.themeArtwork === 'light')
        root.setAttribute('data-theme-artwork-fade', '')
        flushSync(updateTheme)
        // Reading animations flushes the style change so the fade can finish before unlocking.
        await Promise.allSettled(lightArtwork?.getAnimations?.().map((animation) => animation.finished) ?? [])
        return
      }

      const { left, top, width, height } = button.getBoundingClientRect()
      const x = left + width / 2
      const y = top + height / 2
      const radius = Math.ceil(Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      ))

      root.style.setProperty('--reveal-x', `${x}px`)
      root.style.setProperty('--reveal-y', `${y}px`)
      root.style.setProperty('--reveal-radius', `${radius}px`)
      root.setAttribute('data-theme-reveal', '')

      const transition = document.startViewTransition(() => flushSync(updateTheme))
      await transition.ready.catch(() => {})
      await transition.finished
    } catch {
      updateTheme()
    } finally {
      root.removeAttribute('data-theme-reveal')
      root.removeAttribute('data-theme-artwork-fade')
      root.style.removeProperty('--reveal-x')
      root.style.removeProperty('--reveal-y')
      root.style.removeProperty('--reveal-radius')
      transitionRunning.current = false
    }
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      data-switched={switched ? '' : undefined}
      onClick={toggleTheme}
    >
      {isDark
        ? <Sun className="theme-toggle-icon" size={18} aria-hidden="true" />
        : <Moon className="theme-toggle-icon" size={18} aria-hidden="true" />}
    </button>
  )
}
