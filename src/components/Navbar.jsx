import { useRef } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import { profile } from '../data/portfolio'

const links = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar() {
  const ref = useRef(null)

  // Se oculta al bajar y reaparece al subir.
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const show = gsap.from(ref.current, { yPercent: -100, paused: true, duration: 0.3 }).progress(1)
      let last = 0
      const onScroll = () => {
        const y = window.scrollY
        y > last && y > 120 ? show.reverse() : show.play()
        last = y
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    })
  })

  return (
    <header ref={ref} className="navbar">
      <a href="#inicio" className="navbar__logo">{profile.name}<span>.</span></a>
      <nav>
        {links.map((l) => (
          <a key={l.href} href={l.href}>{l.label}</a>
        ))}
      </nav>
    </header>
  )
}
