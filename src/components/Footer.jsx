import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="footer container">
      <p>© {new Date().getFullYear()} {profile.name} · Hecho con React y GSAP</p>
    </footer>
  )
}
