import { useEffect, useId, useRef, useState } from 'react'
import { TerminalPixelArt } from './TerminalPixelArt'

const notificationDuration = 3400

export function AchievementNotification({ achievement, onDismiss }) {
  useEffect(() => {
    if (!achievement) return
    const timer = window.setTimeout(onDismiss, notificationDuration)
    return () => window.clearTimeout(timer)
  }, [achievement, onDismiss])

  return (
    <div className="retro-notifications" role="status" aria-atomic="true">
      {achievement && (
        <div className="retro-toast" key={achievement.name}>
          <TerminalPixelArt kind={achievement.icon} />
          <div><span>★ Achievement unlocked</span><p>{achievement.name}</p></div>
        </div>
      )}
    </div>
  )
}

export function AchievementPanel({ achievements, unlocked }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const toggle = useRef(null)
  const close = useRef(null)

  useEffect(() => {
    if (open) close.current?.focus()
  }, [open])

  function dismiss() {
    setOpen(false)
    toggle.current?.focus()
  }

  function handleKeyDown(event) {
    if (event.key !== 'Escape' || !open) return
    event.stopPropagation()
    dismiss()
  }

  const progress = `${unlocked.length}/${Object.keys(achievements).length}`

  return (
    <div className="retro-achievements" onKeyDown={handleKeyDown}>
      <button className="retro-achievement-toggle" type="button" ref={toggle} aria-expanded={open}
        aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}>
        Achievements: {progress}
      </button>
      {open && (
        <section className="retro-achievement-panel" id={id} aria-labelledby={`${id}-title`}>
          <div className="retro-achievement-heading">
            <h3 id={`${id}-title`}>Achievements</h3>
            <button type="button" onClick={dismiss} ref={close} aria-label="Close achievements">×</button>
          </div>
          <p>{progress} unlocked</p>
          <ul>
            {Object.entries(achievements).map(([key, { name, icon }]) => {
              const earned = unlocked.includes(key)
              return (
                <li key={key} data-earned={earned}>
                  <TerminalPixelArt kind={earned ? icon : 'lock'} />
                  <span>{earned ? name : <><span aria-hidden="true">???</span><span className="sr-only">Locked achievement</span></>}</span>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}
