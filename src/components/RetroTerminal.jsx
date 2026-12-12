import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import {
  getTerminalCommand, quickCommands, secretDirectory, terminalResponses, welcomeMessage,
} from '@/data/terminalCommands'
import { readAchievements, saveAchievements, terminalAchievements } from '@/data/terminalAchievements'
import { AchievementNotification, AchievementPanel } from './TerminalAchievements'
import { LeafEmblem, TerminalEffect } from './TerminalPixelArt'
import './RetroTerminal.css'

const avatar = '/illustrations/Pixel-Art%20Avatar%20with%20Orange%20Accents.png'
const characterDelay = 12

function TerminalResponse({ response, animate }) {
  const [length, setLength] = useState(() =>
    animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : response.length
  )

  useEffect(() => {
    if (!animate) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer

    if (!motion.matches && response.length) {
      let nextLength = 0
      timer = window.setInterval(() => {
        nextLength += 1
        setLength(nextLength)
        if (nextLength === response.length) window.clearInterval(timer)
      }, characterDelay)
    }

    function finishForReducedMotion(event) {
      if (!event.matches) return
      window.clearInterval(timer)
      setLength(response.length)
    }

    motion.addEventListener('change', finishForReducedMotion)
    return () => {
      window.clearInterval(timer)
      motion.removeEventListener('change', finishForReducedMotion)
    }
  }, [animate, response])

  return <p className="retro-response-text" aria-hidden="true">{response.slice(0, length)}</p>
}

export default function RetroTerminal() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState({ id: 0, command: '', response: welcomeMessage })
  const [unlocked, setUnlocked] = useState(readAchievements)
  const [notifications, setNotifications] = useState([])
  const unlockedRef = useRef(unlocked)
  const lastTyped = useRef('')
  const firstSecretCommand = useRef(null)
  const secretButton = useRef(null)

  useEffect(() => {
    firstSecretCommand.current?.focus({ preventScroll: true })
  }, [output.id])

  function unlock(achievement) {
    const existing = [...new Set([...unlockedRef.current, ...readAchievements()])]
    const earned = ['explorer', achievement].filter((key) => !existing.includes(key))
    const next = [...existing, ...earned]
    unlockedRef.current = next
    setUnlocked(next)
    if (earned.length) {
      saveAchievements(next)
      setNotifications((queue) => [...queue, ...earned])
    }
  }

  const dismissNotification = useCallback(() => {
    setNotifications((queue) => queue.slice(1))
  }, [])

  function execute(value, fromInput = false) {
    const command = value.trim()
    setInput('')
    if (!command) return
    if (fromInput) lastTyped.current = command

    const { response, reset, achievement, effect, showDirectory } = getTerminalCommand(command.toLowerCase())
    if (achievement) unlock(achievement)

    setOutput(({ id }) => ({
      id: id + 1,
      command: reset ? '' : achievement || showDirectory ? command.toUpperCase() : command,
      prompt: effect || showDirectory ? '>' : '❯',
      response,
      effect,
      showDirectory,
    }))
  }

  function executeFromDirectory(name) {
    execute(name)
    secretButton.current?.focus({ preventScroll: true })
  }

  function submit(event) {
    event.preventDefault()
    execute(input, true)
  }

  function recall(event) {
    if (event.key !== 'ArrowUp' || event.nativeEvent.isComposing || !lastTyped.current) return
    event.preventDefault()
    setInput(lastTyped.current)
  }

  return (
    <div className="retro-console">
      <div className="retro-screen">
        <div className="retro-status">
          <span>MOHAN SYSTEM v1.0</span>
          <div className="retro-status-actions">
            <AchievementPanel achievements={terminalAchievements} unlocked={unlocked} />
            <span className="retro-online"><span aria-hidden="true">●</span> ONLINE</span>
            <span className="retro-leaf" role="img" aria-label="Hidden Leaf Village" tabIndex={0}>
              <LeafEmblem />
              <span className="retro-leaf-tooltip" aria-hidden="true">Hidden Leaf Village</span>
            </span>
          </div>
        </div>
        <AchievementNotification achievement={terminalAchievements[notifications[0]]} onDismiss={dismissNotification} />

        <div className="retro-player">
          <div className="retro-avatar">
            <img src={avatar} alt="Pixel-art portrait of Mohan Dinkar" width="96" height="96" loading="lazy" decoding="async" />
            {output.effect === 'aura' && <span key={output.id} className="retro-pixels" aria-hidden="true" />}
          </div>
          <div>
            <p className="retro-player-title">PLAYER_01</p>
            <p>DEVELOPER / LEARNER</p>
            <p>MODE: EXPLORATION</p>
          </div>
        </div>

        <div className="retro-output">
          <p className="retro-echo" aria-hidden="true">{output.command && `${output.prompt} ${output.command}`}</p>
          <div className="retro-responses">
            {terminalResponses.map((response) => (
              <p className="retro-response-text retro-measure" aria-hidden="true" key={response}>{response}</p>
            ))}
            {output.showDirectory ? (
              <p className="retro-response-text">
                {`${secretDirectory.title}\n\n${secretDirectory.intro}\n\n`}
                {secretDirectory.commands.map(({ name, description, achievement }, index) => {
                  const completed = unlocked.includes(achievement)
                  return (
                    <Fragment key={name}>
                      <button type="button" className="retro-secret-command" ref={index === 0 ? firstSecretCommand : undefined}
                        aria-label={`${name}, ${description}${completed ? ', completed' : ''}`}
                        onClick={() => executeFromDirectory(name)}>
                        {name}{completed && <span aria-hidden="true">{'\u00a0✓'}</span>}
                      </button>
                      {` — ${description}\n`}
                    </Fragment>
                  )
                })}
                {`\n${secretDirectory.outro}`}
              </p>
            ) : (
              <TerminalResponse key={output.id} response={output.response} animate={Boolean(output.command)} />
            )}
          </div>
          <TerminalEffect key={output.id} effect={output.effect} />
        </div>
        <div className="sr-only" role="status" aria-atomic="true">
          {output.command && <p>Command: {output.command}</p>}
          <p>{output.response}</p>
        </div>

        <form className="retro-prompt" onSubmit={submit}>
          <span aria-hidden="true">❯</span>
          <input
            aria-label="Terminal command"
            autoCapitalize="none"
            autoComplete="off"
            enterKeyHint="go"
            maxLength={100}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={recall}
            placeholder="Enter command..."
            spellCheck={false}
            type="text"
            value={input}
          />
        </form>
      </div>

      <div className="retro-commands" role="group" aria-label="Quick commands">
        {quickCommands.map(({ name, label }) => (
          <button key={name} type="button" ref={name === 'secret' ? secretButton : undefined}
            onClick={() => execute(name)}>{label}</button>
        ))}
      </div>
      <p className="retro-footer"><span lang="ja">忍道</span> — FIND YOUR OWN WAY.</p>
    </div>
  )
}
