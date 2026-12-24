import { useRef } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import { useReveal } from '../hooks/useReveal'
import { projects } from '../data/portfolio'

export default function Projects() {
  const ref = useRef(null)
  const track = useRef(null)
  useReveal(ref)

  // En escritorio: la sección se fija y los proyectos avanzan en horizontal con el scroll.
  // En celular: lista vertical normal (más cómoda y ligera).
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(`(min-width: 900px) and ${MOTION_OK}`, () => {
        const distance = () => track.current.scrollWidth - window.innerWidth
        gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })
      })
    },
    { scope: ref }
  )

  return (
    <section id="proyectos" ref={ref} className="projects">
      <div className="container">
        <h2 className="section__title" data-reveal>Proyectos</h2>
      </div>
      <div ref={track} className="projects__track">
        {projects.map((p, i) => (
          <article key={p.title} className="project-card">
            <div className="project-card__image">
              {/* Si no hay imagen aún, se muestra el número del proyecto */}
              <img src={p.image} alt={p.title} loading="lazy" onError={(e) => (e.currentTarget.style.display = 'none')} />
              <span>0{i + 1}</span>
            </div>
            <div className="project-card__body">
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <dl>
                <dt>Problema</dt><dd>{p.problem}</dd>
                <dt>Resultado</dt><dd>{p.result}</dd>
              </dl>
              <ul className="tags">
                {p.stack.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <div className="project-card__links">
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Ver demo ↗</a>}
                {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">Código ↗</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
