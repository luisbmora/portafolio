import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from '../lib/gsap'

// Aparece suavemente todo elemento con el atributo data-reveal dentro de `scope`.
// Uso: const ref = useRef(); useReveal(ref); <div ref={ref}><p data-reveal>…</p></div>
export function useReveal(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const items = scope.current.querySelectorAll('[data-reveal]')
        if (!items.length) return
        gsap.set(items, { autoAlpha: 0, y: 40 })
        ScrollTrigger.batch(items, {
          start: 'top 85%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12 }),
        })
      })
    },
    { scope }
  )
}
