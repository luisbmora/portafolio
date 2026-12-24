import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import { useReveal } from '../hooks/useReveal'
import { projects } from '../data/portfolio'

// Carrusel de proyectos controlado por el usuario:
// flechas, puntos, swipe en celular, arrastre con mouse y teclado (← →).
// El scroll de la página ya no mueve las tarjetas, así se puede regresar a cualquiera.
export default function Projects() {
  const ref = useRef(null)
  const track = useRef(null)
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false })
  const [active, setActive] = useState(0)
  const [edges, setEdges] = useState({ start: true, end: false })
  useReveal(ref)

  // Las tarjetas entran escalonadas la primera vez que se ve la sección.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.from('.project-card', {
          y: 60,
          autoAlpha: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: track.current, start: 'top 80%', once: true },
        })
      })
    },
    { scope: ref }
  )

  const cards = () => Array.from(track.current?.children ?? [])

  // Detecta qué tarjeta está más cerca del inicio del carrusel.
  const updateState = () => {
    const el = track.current
    if (!el) return
    const left = el.getBoundingClientRect().left
    let closest = 0
    let min = Infinity
    cards().forEach((card, i) => {
      const d = Math.abs(card.getBoundingClientRect().left - left - parseFloat(getComputedStyle(el).paddingLeft))
      if (d < min) { min = d; closest = i }
    })
    setActive(closest)
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }

  useEffect(() => {
    const el = track.current
    updateState()
    el.addEventListener('scroll', updateState, { passive: true })
    window.addEventListener('resize', updateState)
    return () => {
      el.removeEventListener('scroll', updateState)
      window.removeEventListener('resize', updateState)
    }
  }, [])

  const goTo = (i) => {
    const el = track.current
    const card = cards()[Math.max(0, Math.min(i, projects.length - 1))]
    if (!el || !card) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({
      left: card.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft),
      behavior: reduce ? 'auto' : 'smooth',
    })
  }

  // Arrastre con mouse (en touch el swipe nativo ya funciona).
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    drag.current = { active: true, startX: e.clientX, startScroll: track.current.scrollLeft, moved: false }
    track.current.classList.add('is-dragging')
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d.active) return
    const dx = e.clientX - d.startX
    if (Math.abs(dx) > 5) d.moved = true
    track.current.scrollLeft = d.startScroll - dx
  }
  const endDrag = () => {
    if (!drag.current.active) return
    drag.current.active = false
    track.current.classList.remove('is-dragging')
    goTo(active) // acomoda a la tarjeta más cercana
  }
  // Evita abrir un link si en realidad estaba arrastrando.
  const onClickCapture = (e) => {
    if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false }
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(active + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(active - 1) }
  }

  return (
    <section id="proyectos" ref={ref} className="projects">
      <div className="container projects__header">
        <h2 className="section__title" data-reveal>Proyectos</h2>
        <div className="projects__controls" data-reveal>
          <span className="projects__counter">
            {String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
          <button type="button" className="projects__arrow" onClick={() => goTo(active - 1)} disabled={edges.start} aria-label="Proyecto anterior">←</button>
          <button type="button" className="projects__arrow" onClick={() => goTo(active + 1)} disabled={edges.end} aria-label="Siguiente proyecto">→</button>
        </div>
      </div>

      <div
        ref={track}
        className="projects__track"
        tabIndex={0}
        role="region"
        aria-label="Carrusel de proyectos"
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
      >
        {projects.map((p, i) => (
          <article key={p.title} className={`project-card${i === active ? ' is-active' : ''}`}>
            <div className="project-card__image">
              {/* Si no hay imagen aún, se muestra el número del proyecto */}
              <img src={p.image} alt={p.title} loading="lazy" draggable="false" onError={(e) => (e.currentTarget.style.display = 'none')} />
              <span>{String(i + 1).padStart(2, '0')}</span>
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

      <div className="projects__dots" role="tablist" aria-label="Elegir proyecto">
        {projects.map((p, i) => (
          <button
            key={p.title}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Ir a ${p.title}`}
            className={`projects__dot${i === active ? ' is-active' : ''}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  )
}
