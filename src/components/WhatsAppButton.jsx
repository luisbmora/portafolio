import { useRef } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import { whatsappUrl } from '../lib/whatsapp'

// Botón flotante de WhatsApp: aparece después del hero y se queda en la esquina.
export default function WhatsAppButton() {
  const ref = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.from(ref.current, { scale: 0, autoAlpha: 0, duration: 0.6, delay: 1.5, ease: 'back.out(1.7)' })
      // Pulso suave para llamar la atención, sin ser molesto.
      gsap.to('.wa-float__pulse', { scale: 1.6, autoAlpha: 0, duration: 1.8, repeat: -1, ease: 'power2.out', delay: 2.2 })
    })
  })

  return (
    <a
      ref={ref}
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      className="wa-float"
      aria-label="Escríbeme por WhatsApp"
    >
      <span className="wa-float__pulse" aria-hidden="true" />
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 3C7 3 3 6.9 3 11.7c0 2.1.8 4 2.1 5.5L4 21l4-1.2c1.2.6 2.6.9 4 .9 5 0 9-3.9 9-8.7S17 3 12 3Zm-3.3 7.2c.2-.5.4-.5.6-.5h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.5l-.4.5c-.1.1-.2.3 0 .5.4.7 1 1.3 1.7 1.7.2.1.4.1.5 0l.5-.6c.1-.2.3-.2.5-.1l1.6.8c.2.1.3.2.3.4 0 .7-.5 1.6-1.4 1.7-1.5.2-3.2-.6-4.4-1.8-1.2-1.2-2-2.8-1.8-4.3l.2-.8Z"
        />
      </svg>
      <span className="wa-float__label">WhatsApp</span>
    </a>
  )
}
