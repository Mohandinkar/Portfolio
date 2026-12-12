import { useEffect, useRef } from 'react'
import PortraitParallax from './PortraitParallax'
import { personalAvatar } from '../data/portfolioAssets'
import { themeTransitionStart } from '../lib/themeEvents'

const desktopAssembly = { duration: 1350, delay: 675, transparent: false }
const mobileAssembly = { duration: 560, delay: 160, transparent: true }

function pixelOrder(columns, rows) {
  return Array.from({ length: columns * rows }, (_, index) => {
    const x = index % columns
    const y = Math.floor(index / columns)
    const distance = Math.hypot(x / columns - .5, y / rows - .36)
    return { x, y, order: distance * .42 + Math.random() * .58 }
  }).sort((first, second) => first.order - second.order)
}

function playAssembly(frame, canvas, { duration, delay, transparent }) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const { width, height } = frame.getBoundingClientRect()
  const paint = canvas.getContext('2d')

  if (!paint || !width || !height || motion.matches || !window.IntersectionObserver) {
    frame.dataset.assembly = 'done'
    return
  }

  const activeTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  const image = frame.querySelector(transparent ? 'img' : `[data-theme-artwork="${activeTheme}"]`)
  const resolution = Math.min(window.devicePixelRatio || 1, 2)
  const block = Math.round(Math.max(6, Math.min(12, width / 43)) * resolution)
  canvas.width = Math.round(width * resolution)
  canvas.height = Math.round(height * resolution)
  if (transparent) {
    paint.imageSmoothingEnabled = false
  } else {
    paint.fillStyle = getComputedStyle(frame).backgroundColor
    paint.fillRect(0, 0, canvas.width, canvas.height)
  }
  frame.dataset.assembly = 'assembling'

  const pixels = pixelOrder(Math.ceil(canvas.width / block), Math.ceil(canvas.height / block))
  const earliestStart = performance.now() + delay
  let frameRequest
  let startTimer
  let cancelled = false
  let firstFrame
  let revealed = 0
  let sourceScaleX
  let sourceScaleY

  function paintAvatarTile(left, top) {
    const tileWidth = Math.min(block, canvas.width - left)
    const tileHeight = Math.min(block, canvas.height - top)

    paint.drawImage(image, left * sourceScaleX, top * sourceScaleY,
      tileWidth * sourceScaleX, tileHeight * sourceScaleY,
      left, top, tileWidth, tileHeight)
  }

  function finish() {
    if (cancelled) return
    cancelled = true
    cancelAnimationFrame(frameRequest)
    clearTimeout(startTimer)
    frame.dataset.assembly = 'done'
    observer.disconnect()
    motion.removeEventListener('change', finish)
    window.removeEventListener('resize', finish)
    document.removeEventListener(themeTransitionStart, finish)
    canvas.width = canvas.height = 0
  }

  function draw(now) {
    firstFrame ??= now
    const progress = Math.min((now - firstFrame) / duration, 1)
    const eased = progress * progress * (3 - 2 * progress)
    const target = Math.floor(eased * pixels.length)

    while (revealed < target) {
      const { x, y } = pixels[revealed++]
      if (transparent) paintAvatarTile(x * block, y * block)
      else paint.clearRect(x * block, y * block, block, block)
    }

    if (progress === 1) {
      finish()
      return
    }

    frameRequest = requestAnimationFrame(draw)
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) finish()
  })
  observer.observe(frame)
  motion.addEventListener('change', finish)
  window.addEventListener('resize', finish)
  document.addEventListener(themeTransitionStart, finish)

  image.decode().then(() => {
    if (!cancelled) {
      sourceScaleX = image.naturalWidth / canvas.width
      sourceScaleY = image.naturalHeight / canvas.height
      startTimer = window.setTimeout(() => {
        frameRequest = requestAnimationFrame(draw)
      }, Math.max(0, earliestStart - performance.now()))
    }
  }, () => {
    if (!cancelled) finish()
  })

  return finish
}

function usePortraitAssembly(options) {
  const frame = useRef(null)
  const canvas = useRef(null)

  useEffect(() => {
    if (frame.current.dataset.assembly === 'done') return
    const element = frame.current
    const stop = playAssembly(element, canvas.current, options)
    // Keep the pending state for React Strict Mode's initial effect replay.
    return () => {
      stop?.()
      element.dataset.assembly = 'pending'
    }
  }, [options])

  return { frame, canvas }
}

export function MobileHeroAvatar() {
  const { frame, canvas } = usePortraitAssembly(mobileAssembly)

  return (
    <div
      className="hero-mobile-avatar"
      ref={frame}
      data-assembly="pending"
      role="img"
      aria-label="Pixel-art avatar of Mohan Dinkar"
    >
      <picture>
        <source media="(width < 768px)" srcSet={personalAvatar} />
        <img width="96" height="96" alt="" decoding="async" />
      </picture>
      <canvas className="portrait-assembly" ref={canvas} aria-hidden="true" />
    </div>
  )
}

export default function InteractivePixelPortrait({ images, width, height, label, layers }) {
  const { frame, canvas } = usePortraitAssembly(desktopAssembly)

  return (
    <div
      className="hero-illustration"
      ref={frame}
      data-assembly="pending"
      role="img"
      aria-label={label}
    >
      {Object.entries(images).map(([theme, src]) => (
        <img
          key={theme}
          data-theme-artwork={theme}
          src={src}
          width={width}
          height={height}
          alt=""
          fetchPriority={theme === 'dark' ? 'high' : undefined}
          onError={(event) => event.currentTarget.setAttribute('data-unavailable', '')}
        />
      ))}
      {layers && <PortraitParallax layers={layers} frame={frame} />}
      <canvas className="portrait-assembly" ref={canvas} aria-hidden="true" />
    </div>
  )
}
