import { useRef } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import { useReveal } from '../hooks/useReveal'
import { experience } from '../data/portfolio'

export default function Experience() {
  const ref = useRef(null)
  useReveal(ref)

  // La línea de la timeline se "dibuja" conforme haces scroll.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.from('.timeline__line', {
          scaleY: 0,
          transformOrigin: 'top',
          ease: 'none',
          scrollTrigger: { trigger: '.timeline', start: 'top 75%', end: 'bottom 60%', scrub: true },
        })
      })
    },
    { scope: ref }
  )

  return (
    <section id="experiencia" ref={ref} className="section container">
      <h2 className="section__title" data-reveal>Experiencia</h2>
      <div className="timeline">
        <span className="timeline__line" aria-hidden="true" />
        <ol>
          {experience.map((e) => (
            <li key={e.period} className="timeline__item" data-reveal>
              <span className="timeline__period">{e.period}</span>
              <h3>{e.role} <small>· {e.company}</small></h3>
              <p>{e.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
