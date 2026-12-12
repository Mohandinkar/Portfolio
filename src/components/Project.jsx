import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Github, X } from 'lucide-react'
import { experience, projects } from '../data/work'
import SpotlightHeading from './SpotlightHeading'
import './Work.css'

const previewDuration = 380
const compactLayout = '(max-width: 760px)'
const number = (index) => String(index + 1).padStart(2, '0')

function TechnologyList({ tags }) {
  return (
    <ul className="work-tags" aria-label="Technologies">
      {tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  )
}

function WorkSubheading({ id, children, count }) {
  return (
    <div className="work-subheading">
      <h3 id={id}>{children}</h3>
      {count && <span>{count}</span>}
    </div>
  )
}

function ExperienceBlock() {
  return (
    <section className="work-experience" aria-labelledby="work-experience-title">
      <WorkSubheading id="work-experience-title">01 / Experience</WorkSubheading>
      <article className="work-experience-entry" data-work-reveal>
        <span className="work-experience-number" aria-hidden="true">01.</span>
        <div>
          <h4>{experience.company}</h4>
          <p className="work-role">{experience.role}</p>
          <p className="work-meta">{experience.duration} <span aria-hidden="true">·</span> {experience.location}</p>
          <ul className="work-responsibilities">
            {experience.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
          </ul>
          <TechnologyList tags={experience.tags} />
        </div>
      </article>
    </section>
  )
}

function ProjectIndexItem({ project, index, active, select, open }) {
  return (
    <li
      className="work-index-row"
      data-active={active}
      data-work-reveal
      style={{ '--work-delay': `${index * 45}ms` }}
      onFocus={() => select(index)}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') select(index)
      }}
    >
      <button
        type="button"
        className="work-project-select"
        aria-pressed={active}
        onClick={(event) => {
          select(index)
          if (!window.matchMedia(compactLayout).matches) open(project, event.currentTarget)
        }}
      >
        <span className="work-project-number" aria-hidden="true">{number(index)}.</span>
        <span className="work-project-text">
          <span className="work-project-title">{project.title}</span>
          <span className="work-project-category">{project.category}</span>
        </span>
      </button>
      <button
        type="button"
        className="work-project-details"
        aria-label={`Open details for ${project.title}`}
        aria-haspopup="dialog"
        onClick={(event) => open(project, event.currentTarget)}
      >
        <span>Details</span><ArrowUpRight aria-hidden="true" size={19} />
      </button>
    </li>
  )
}

function ProjectIndex({ active, select, open }) {
  return (
    <ol className="work-index">
      {projects.map((project, index) => (
        <ProjectIndexItem key={project.id} project={project} index={index} active={active === index} select={select} open={open} />
      ))}
    </ol>
  )
}

function ProjectPreview({ active }) {
  const [{ current, previous }, setPreview] = useState({ current: 0, previous: null })
  const images = useRef([])
  const nextAvailable = useRef(0)

  useEffect(() => {
    if (active === current) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let cancelled = false
    let timeout
    const image = images.current[active]

    image.decode().then(() => {
      if (cancelled) return
      const delay = motion.matches ? 0 : Math.max(0, nextAvailable.current - performance.now())
      timeout = window.setTimeout(() => {
        nextAvailable.current = motion.matches ? 0 : performance.now() + previewDuration
        setPreview({ current: active, previous: current })
      }, delay)
    }, () => {
      // Retain the last rendered preview if the requested screenshot cannot decode.
    })

    return () => {
      cancelled = true
      window.clearTimeout(timeout)
    }
  }, [active, current])

  return (
    <div className="work-preview" data-work-reveal style={{ '--work-preview-duration': `${previewDuration}ms` }}>
      <div className="work-preview-frame">
        {projects.map((project, index) => (
          <img
            key={project.id}
            ref={(image) => { images.current[index] = image }}
            src={project.image}
            alt={`${project.title} screenshot`}
            aria-hidden={index !== current}
            data-preview-layer={index === current ? (previous === null ? 'initial' : 'current') : index === previous ? 'previous' : 'hidden'}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
      <div className="work-preview-copy" aria-live="polite">
        {projects.map((project, index) => (
          <div key={project.id} className="work-preview-description" data-preview-current={index === current} aria-hidden={index !== current}>
            <p className="work-preview-label">Project {number(index)}</p>
            <h4>{project.title}</h4>
            <p>{project.description}</p>
            <TechnologyList tags={project.tags} />
          </div>
        ))}
      </div>
    </div>
  )
}

function ProjectDetailsModal({ project, trigger, dismiss }) {
  const dialog = useRef(null)
  const closeButton = useRef(null)

  useEffect(() => {
    const element = dialog.current
    if (!element.open) element.showModal()
    closeButton.current.focus({ preventScroll: true })
  }, [])

  function handleClose() {
    dismiss()
    trigger.focus({ preventScroll: true })
  }

  return (
    <dialog
      className="work-dialog"
      ref={dialog}
      aria-labelledby="work-dialog-title"
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close()
      }}
    >
      <div className="work-dialog-content">
        <header className="work-dialog-heading">
          <h2 id="work-dialog-title">{project.title}</h2>
          <button ref={closeButton} type="button" aria-label="Close project details" onClick={() => dialog.current.close()}>
            <X size={21} aria-hidden="true" />
          </button>
        </header>
        <img className="work-dialog-screenshot" src={project.image} alt={`${project.title} screenshot`} />
        <p className="work-dialog-description">{project.description}</p>
        <TechnologyList tags={project.tags} />
        <div className="work-dialog-links">
          <a className="button button-small" href={project.github} target="_blank" rel="noreferrer">
            <Github size={16} aria-hidden="true" /> GitHub repository
          </a>
          {project.live && (
            <a className="button button-small button-primary" href={project.live} target="_blank" rel="noreferrer">
              Live demo <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </dialog>
  )
}

export default function WorkSection() {
  const section = useRef(null)
  const [active, setActive] = useState(0)
  const [details, setDetails] = useState(null)

  useEffect(() => {
    const element = section.current
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.dataset.visible = ''
        observer.unobserve(entry.target)
      }
    }, { threshold: .1 })
    element.dataset.animate = ''
    element.querySelectorAll('[data-work-reveal]').forEach((child) => observer.observe(child))
    return () => {
      observer.disconnect()
      delete element.dataset.animate
    }
  }, [])

  function open(project, trigger) {
    setActive(projects.indexOf(project))
    setDetails({ project, trigger })
  }

  return (
    <section id="projects" className="shell chapter editorial-work" aria-labelledby="work-title" ref={section}>
      <header className="work-heading" data-work-reveal>
        <p className="eyebrow">04 / Selected Work</p>
        <SpotlightHeading className="section-title" id="work-title">Ideas turned into reality<span>.</span></SpotlightHeading>
        <p>A collection of experiences, experiments and things I've built.</p>
      </header>

      <ExperienceBlock />

      <section className="work-personal" aria-labelledby="work-personal-title">
        <WorkSubheading id="work-personal-title" count={`${String(projects.length).padStart(2, '0')} Projects`}>
          02 / Personal Projects
        </WorkSubheading>
        <div className="work-showcase">
          <ProjectIndex active={active} select={setActive} open={open} />
          <ProjectPreview active={active} />
        </div>
      </section>

      <footer className="work-footer">
        <span>Designed. Developed. Deployed.</span>
        <a className="text-link" href="https://github.com/Mohandinkar" target="_blank" rel="noreferrer">
          View GitHub <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </footer>

      {details && <ProjectDetailsModal project={details.project} trigger={details.trigger} dismiss={() => setDetails(null)} />}
    </section>
  )
}
