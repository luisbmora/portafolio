import { useRef } from 'react'
import { useReveal } from '../hooks/useReveal'
import { profile } from '../data/portfolio'
import { whatsappUrl } from '../lib/whatsapp'

export default function Contact() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section id="contacto" ref={ref} className="section container contact">
      <h2 className="contact__title" data-reveal>¿Tienes un proyecto en mente?</h2>
      <p data-reveal>Escríbeme y platicamos. Respondo en menos de 24 horas. 🙌</p>
      <div className="hero__actions" data-reveal>
        <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn btn--whatsapp">Escríbeme por WhatsApp</a>
        <a href={`mailto:${profile.email}`} className="btn btn--primary">{profile.email}</a>
        <a href={profile.cv} className="btn" download>Descargar CV</a>
      </div>
      <ul className="contact__socials" data-reveal>
        {profile.socials.map((s) => (
          <li key={s.label}><a href={s.url} target="_blank" rel="noreferrer">{s.label} ↗</a></li>
        ))}
      </ul>
    </section>
  )
}
