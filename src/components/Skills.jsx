import { useRef } from 'react'
import { useReveal } from '../hooks/useReveal'
import { skills } from '../data/portfolio'

export default function Skills() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section id="habilidades" ref={ref} className="section container">
      <h2 className="section__title" data-reveal>Stack</h2>
      <div className="skills">
        {skills.map((g) => (
          <div key={g.group} className="skills__group" data-reveal>
            <h3>{g.group}</h3>
            <ul className="tags">
              {g.items.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
