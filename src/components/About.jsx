import { useRef } from 'react'
import { useReveal } from '../hooks/useReveal'
import { about } from '../data/portfolio'

export default function About() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section id="sobre-mi" ref={ref} className="section container">
      <h2 className="section__title" data-reveal>Sobre mí</h2>
      <div className="about">
        <div className="about__text">
          {about.paragraphs.map((p, i) => (
            <p key={i} data-reveal>{p}</p>
          ))}
        </div>
        <ul className="about__stats">
          {about.stats.map((s) => (
            <li key={s.label} data-reveal>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
