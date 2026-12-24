import { useRef } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import { useReveal } from '../hooks/useReveal'
import { projects } from '../data/portfolio'

// Cada proyecto vive en su propia "escena" alta. Al llegar con el scroll, la tarjeta se queda
// fija (sticky), crece y muestra el detalle; al seguir bajando vuelve a su tamaño compacto.
// Todo va ligado al scroll (scrub), así que subir o bajar la reproduce hacia adelante o atrás.

const pad = (n) => String(n).padStart(2, '0')

export default function Projects() {
  const ref = useRef(null)
  useReveal(ref)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        { desktop: '(min-width: 900px)', motion: MOTION_OK },
        (ctx) => {
          const { desktop, motion } = ctx.conditions
          if (!motion) return // con "reducir movimiento" todo queda abierto (ver CSS)

          gsap.utils.toArray('.pscene', ref.current).forEach((scene) => {
            const card = scene.querySelector('.pcard')
            const details = scene.querySelector('.pcard__details')
            // Funciones: se recalculan si cambia el tamaño de la ventana
            const compact = () => (desktop ? 560 : window.innerWidth - 32)
            const full = () => (desktop ? Math.min(1040, window.innerWidth - 96) : window.innerWidth - 32)

            gsap.set(details, { height: 0, autoAlpha: 0 })
            gsap.set(card, { width: compact })

            const tl = gsap.timeline({
              defaults: { ease: 'power2.inOut' },
              scrollTrigger: {
                trigger: scene,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            })

            tl.to(card, { width: full, borderColor: 'rgba(124, 92, 255, 0.8)', boxShadow: '0 30px 80px rgba(124, 92, 255, 0.18)', duration: 1 })
              .to(details, { height: 'auto', autoAlpha: 1, duration: 1 }, '<')
              .from(scene.querySelectorAll('.pcard__details [data-stagger]'), { y: 24, autoAlpha: 0, stagger: 0.12, duration: 0.6 }, '-=0.4')
              .to({}, { duration: 1.4 }) // se queda abierta un rato para leerla
              .to(details, { height: 0, autoAlpha: 0, duration: 1 })
              .to(card, { width: compact, borderColor: 'rgba(38, 41, 49, 1)', boxShadow: '0 0 0 rgba(0,0,0,0)', duration: 1 }, '<')
          })
        }
      )
    },
    { scope: ref }
  )

  return (
    <section id="proyectos" ref={ref} className="projects">
      <div className="container projects__header">
        <h2 className="section__title" data-reveal>Proyectos</h2>
        <p className="projects__hint" data-reveal>Haz scroll para ver cada uno a detalle ↓</p>
      </div>

      {projects.map((p, i) => (
        <div className="pscene" key={p.title}>
          <div className="pscene__sticky">
            <article className="pcard">
              <header className="pcard__top">
                <span className="pcard__index">{pad(i + 1)} / {pad(projects.length)}</span>
                <h3>{p.title}</h3>
                <p className="pcard__summary">{p.summary}</p>
                <ul className="tags">
                  {p.stack.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </header>

              <div className="pcard__details">
                <div className="pcard__grid">
                  <div className="pcard__text">
                    <div data-stagger>
                      <h4>Problema</h4>
                      <p>{p.problem}</p>
                    </div>
                    <div data-stagger>
                      <h4>Resultado</h4>
                      <p>{p.result}</p>
                    </div>
                    {(p.demo || p.repo) && (
                      <div className="pcard__links" data-stagger>
                        {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="btn btn--primary">Ver demo ↗</a>}
                        {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="btn">Código ↗</a>}
                      </div>
                    )}
                  </div>

                  {/* Ventana tipo editor con el proyecto descrito como código */}
                  <div className="pcard__code" data-stagger aria-hidden="true">
                    <div className="pcard__code-bar">
                      <span /><span /><span />
                      <em>project.js</em>
                    </div>
                    <pre>
                      <code>
                        <span className="c">{`// ${p.title}`}</span>{'\n'}
                        <span className="k">const</span> project = {'{'}{'\n'}
                        {'  '}stack: [{p.stack.map((t, j) => (
                          <span key={t}><span className="s">'{t}'</span>{j < p.stack.length - 1 ? ', ' : ''}</span>
                        ))}],{'\n'}
                        {'}'}
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      ))}
    </section>
  )
}
