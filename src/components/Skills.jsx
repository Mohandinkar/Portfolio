import { createElement, useEffect, useRef } from 'react'
import { Route } from 'lucide-react'
import {
  SiCplusplus, SiExpress, SiFirebase, SiGit, SiGithub, SiJavascript, SiJsonwebtokens,
  SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiPostman, SiReact, SiRender,
  SiTailwindcss, SiTypescript, SiVercel,
} from 'react-icons/si'
import SpotlightHeading from './SpotlightHeading'
import './Skills.css'

const categories = [
  {
    title: 'Frontend',
    skills: [
      ['JavaScript', SiJavascript, '#896900', '#f7df1e'],
      ['TypeScript', SiTypescript, '#3178c6', '#60a5ef'],
      ['React.js', SiReact, '#087ea4', '#61dafb'],
      ['Next.js', SiNextdotjs],
      ['Tailwind CSS', SiTailwindcss, '#087f98', '#38bdf8'],
    ],
  },
  {
    title: 'Backend & Data',
    skills: [
      ['Node.js', SiNodedotjs, '#438536', '#8abf69'],
      ['Express.js', SiExpress],
      ['MongoDB', SiMongodb, '#128747', '#36ca78'],
      ['MySQL', SiMysql, '#226986', '#7ab6cb'],
      ['Firebase', SiFirebase, '#cd580d', '#ffb74d'],
      ['REST APIs', Route],
      ['JWT Authentication', SiJsonwebtokens],
    ],
  },
  {
    title: 'Tools & Languages',
    skills: [
      ['C++', SiCplusplus, '#00599c', '#68a8df'],
      ['Git', SiGit, '#e44c30', '#ff785e'],
      ['GitHub', SiGithub],
      ['Postman', SiPostman, '#d65527', '#ff8151'],
      ['Vercel', SiVercel],
      ['Render', SiRender],
    ],
  },
]

function SkillChip({ skill: [label, icon, color, darkColor] }) {
  return (
    <li className="arsenal-chip">
      {createElement(icon, {
        className: 'arsenal-chip-icon',
        'aria-hidden': true,
        style: { '--brand-color': color, '--brand-color-dark': darkColor },
      })}
      <span>{label}</span>
    </li>
  )
}

export default function Skills() {
  const inventory = useRef(null)

  useEffect(() => {
    const list = inventory.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || !window.IntersectionObserver) return

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.dataset.visible = ''
        observer.unobserve(target)
      }
    }, { threshold: .15 })

    list.dataset.animate = ''
    list.querySelectorAll('[data-arsenal-row]').forEach((row) => observer.observe(row))
    return () => {
      observer.disconnect()
      delete list.dataset.animate
    }
  }, [])

  return (
    <section id="skills" className="shell chapter arsenal" aria-labelledby="arsenal-title">
      <header className="arsenal-heading">
        <p className="eyebrow">03 / My Arsenal</p>
        <SpotlightHeading id="arsenal-title">Tools of my craft.</SpotlightHeading>
        <p>Every new skill unlocks another possibility.</p>
      </header>

      <div className="arsenal-inventory" ref={inventory}>
        {categories.map(({ title, skills }, index) => (
          <section
            className="arsenal-row"
            key={title}
            data-arsenal-row
            style={{ '--arsenal-delay': `${index * 40}ms` }}
            aria-labelledby={`arsenal-category-${index + 1}`}
          >
            <div className="arsenal-category">
              <span className="arsenal-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3 id={`arsenal-category-${index + 1}`}>{title}</h3>
            </div>
            <ul className="arsenal-chips">
              {skills.map((skill) => <SkillChip key={skill[0]} skill={skill} />)}
            </ul>
          </section>
        ))}
      </div>
    </section>
  )
}
