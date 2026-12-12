import { useEffect, useRef, useState } from 'react'

const typingDelay = 110
const backspaceDelay = 65
const holdDelay = 2200
const betweenWordsDelay = 350

export default function Typewriter({ words, viewportSelector }) {
  const container = useRef(null)
  const [typed, setTyped] = useState('')
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (words.length === 0) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const element = container.current
    const viewportTarget = (viewportSelector && element.closest(viewportSelector)) || element
    let visible = !('IntersectionObserver' in window)
    let timer
    let deadline
    let remaining = typingDelay
    let wordIndex = 0
    let characterCount = 0
    let deleting = false

    function advance() {
      timer = undefined
      const word = words[wordIndex]

      if (deleting) {
        characterCount -= 1
        setTyped(word.slice(0, characterCount))
        if (characterCount === 0) {
          deleting = false
          wordIndex = (wordIndex + 1) % words.length
          remaining = betweenWordsDelay
        } else {
          remaining = backspaceDelay
        }
      } else {
        characterCount += 1
        setTyped(word.slice(0, characterCount))
        deleting = characterCount === word.length
        remaining = deleting ? holdDelay : typingDelay
      }

      syncPlayback()
    }

    function syncPlayback() {
      const playing = visible && !motion.matches
      setInView(playing)
      if (playing && timer === undefined) {
        deadline = performance.now() + remaining
        timer = window.setTimeout(advance, remaining)
      } else if (!playing && timer !== undefined) {
        window.clearTimeout(timer)
        timer = undefined
        remaining = Math.max(0, deadline - performance.now())
      }
    }

    const observer = visible ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncPlayback()
    })

    observer?.observe(viewportTarget)
    motion.addEventListener('change', syncPlayback)
    syncPlayback()

    return () => {
      window.clearTimeout(timer)
      motion.removeEventListener('change', syncPlayback)
      observer?.disconnect()
    }
  }, [words, viewportSelector])

  return (
    <span className="typewriter" ref={container}>
      <span className="typewriter-static">{words.join(' ')}</span>
      <span className="typewriter-animation" aria-hidden="true" data-playing={inView}>
        {typed}<span className="typewriter-cursor" />
      </span>
    </span>
  )
}
