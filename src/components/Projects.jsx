import { useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useReveal } from '../hooks/useReveal'
import { projects } from '../data/portfolio'

// Tarjetas compactas en cuadrícula.
// - Con mouse: al pasar encima se abre el detalle completo como una capa sobre las demás
//   (no mueve la página) y al quitar el mouse se cierra de inmediato.
// - En touch (sin hover): un toque abre/cierra la tarjeta.
// - Con teclado: al enfocar la tarjeta (Tab) se abre.

const pad = (n) => String(n).padStart(2, '0')
const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Projects() {
  const ref = useRef(null)
  useReveal(ref)

  const open = (item) => {
    const details = item.querySelector('.pcard__details')
    // Fija la altura del hueco para que la cuadrícula no se mueva mientras la tarjeta crece
    // (si se estaba cerrando, se reabre desde donde iba)
    if (!item.classList.contains('is-open')) {
      item.style.height = `${item.offsetHeight}px`
      item.classList.add('is-open')
    }
    gsap.killTweensOf(details)
    gsap.to(details, { height: 'auto', autoAlpha: 1, duration: reduced() ? 0 : 0.35, ease: 'power2.out' })
    gsap.fromTo(
      item.querySelectorAll('[data-stagger]'),
      { y: 12, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: reduced() ? 0 : 0.3, stagger: 0.05, delay: 0.05, ease: 'power2.out' }
    )
  }

  const close = (item) => {
    const details = item.querySelector('.pcard__details')
    if (!item.classList.contains('is-open')) return
    gsap.killTweensOf(details)
    gsap.to(details, {
      height: 0,
      autoAlpha: 0,
      duration: reduced() ? 0 : 0.2,
      ease: 'power2.in',
      onComplete: () => {
        item.classList.remove('is-open')
        item.style.height = ''
      },
    })
  }

  const onEnter = (e) => canHover() && open(e.currentTarget)
  const onLeave = (e) => canHover() && close(e.currentTarget)
  const onClick = (e) => {
    if (canHover() || e.target.closest('a')) return
    const item = e.currentTarget
    item.classList.contains('is-open') ? close(item) : open(item)
  }
  const onFocus = (e) => open(e.currentTarget)
  const onBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) close(e.currentTarget)
  }

  return (
    <section id="proyectos" ref={ref} className="section container projects">
      <h2 className="section__title" data-reveal>Proyectos</h2>
      <p className="projects__hint" data-reveal>Pasa el mouse sobre un proyecto para ver el detalle (en celular, tócalo).</p>

      <div className="pgrid">
        {projects.map((p, i) => (
          <div
            key={p.title}
            className="pitem"
            data-reveal
            tabIndex={0}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            onClick={onClick}
            onFocus={onFocus}
            onBlur={onBlur}
          >
            <article className="pcard">
              <header className="pcard__top">
                <span className="pcard__index">{pad(i + 1)}</span>
                <h3>{p.title}</h3>
                <p className="pcard__summary">{p.summary}</p>
                <ul className="tags">
                  {p.stack.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </header>

              <div className="pcard__details">
                <div className="pcard__inner">
                  <div data-stagger>
                    <h4>Problema</h4>
                    <p>{p.problem}</p>
                  </div>
                  <div data-stagger>
                    <h4>Resultado</h4>
                    <p>{p.result}</p>
                  </div>

                  {/* Ventana tipo editor con el stack como código */}
                  <div className="pcard__code" data-stagger aria-hidden="true">
                    <div className="pcard__code-bar"><span /><span /><span /><em>project.js</em></div>
                    <pre>
                      <code>
                        <span className="k">const</span> stack = [{p.stack.map((t, j) => (
                          <span key={t}><span className="s">'{t}'</span>{j < p.stack.length - 1 ? ', ' : ''}</span>
                        ))}]
                      </code>
                    </pre>
                  </div>

                  {(p.demo || p.repo) && (
                    <div className="pcard__links" data-stagger>
                      {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="btn btn--primary">Ver demo ↗</a>}
                      {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="btn">Código ↗</a>}
                    </div>
                  )}
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}
