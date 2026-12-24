import { useRef } from 'react'
import { gsap, SplitText, useGSAP, MOTION_OK } from '../lib/gsap'
import { profile } from '../data/portfolio'

export default function Hero() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        // El título aparece letra por letra (SplitText).
        const split = SplitText.create('.hero__title', { type: 'chars,words', mask: 'chars' })
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
        tl.from(split.chars, { yPercent: 110, duration: 0.9, stagger: 0.025 })
          .from('.hero__eyebrow, .hero__tagline, .hero__actions', { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.1 }, '-=0.5')

        // Parallax sutil al hacer scroll.
        gsap.to('.hero__content', {
          yPercent: 30,
          autoAlpha: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
        })

        return () => split.revert()
      })
    },
    { scope: ref }
  )

  return (
    <section id="inicio" ref={ref} className="hero">
      <div className="hero__content container">
        <p className="hero__eyebrow">👋 Hola, soy {profile.name} · {profile.location}</p>
        <h1 className="hero__title">{profile.role}</h1>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__actions">
          <a href="#proyectos" className="btn btn--primary">Ver proyectos</a>
          <a href="#contacto" className="btn">Contáctame</a>
        </div>
      </div>
    </section>
  )
}
