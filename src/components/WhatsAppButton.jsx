import { useRef } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import { whatsappUrl } from '../lib/whatsapp'
import { FaWhatsapp } from 'react-icons/fa'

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
      <FaWhatsapp size={26} aria-hidden="true" />
      <span className="wa-float__label">WhatsApp</span>
    </a>
  )
}
