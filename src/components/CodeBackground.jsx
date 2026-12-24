import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

// Fondo animado: fragmentos de código que flotan hacia arriba con profundidad (parallax
// con el mouse y el scroll). Va en un <canvas> fijo detrás del contenido.
const SNIPPETS = [
  'const', 'let', '=>', '{ }', '</>', 'async', 'await', 'return', 'import', 'export',
  'useState()', 'useEffect', 'git push', 'npm run dev', 'SELECT * FROM', 'JOIN', 'WHERE',
  'public class', 'namespace', 'var', 'Task<T>', '.NET', 'C#', 'React', 'Node.js', 'SQL',
  'AWS', 'Lambda', 'S3', 'EC2', 'RDS', 'GSAP', 'API', 'GET /api', 'POST', '200 OK',
  '[]', '()', '&&', '||', '===', '!==', '0101', '{...props}', 'map()', 'try { }', 'catch',
]

const ACCENT = [124, 92, 255]
const MUTED = [154, 156, 163]

export default function CodeBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    let width = 0
    let height = 0
    let tokens = []

    const makeToken = (randomY = true) => {
      const depth = Math.random() // 0 = lejos, 1 = cerca
      return {
        text: SNIPPETS[Math.floor(Math.random() * SNIPPETS.length)],
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 40,
        depth,
        size: 11 + depth * 9,
        speed: 0.15 + depth * 0.45,
        alpha: 0.08 + depth * 0.22,
        accent: Math.random() < 0.35,
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // Menos fragmentos en pantallas chicas para que se lea bien y no consuma batería.
      const count = Math.round(Math.min(70, (width * height) / 22000))
      tokens = Array.from({ length: count }, () => makeToken(true))
    }

    const draw = () => {
      // Suaviza el movimiento del mouse
      mouse.x += (mouse.tx - mouse.x) * 0.05
      mouse.y += (mouse.ty - mouse.y) * 0.05
      const scroll = window.scrollY

      ctx.clearRect(0, 0, width, height)
      for (const t of tokens) {
        if (!reduce) t.y -= t.speed
        if (t.y < -40) Object.assign(t, makeToken(false))

        const px = t.x + mouse.x * t.depth * 25
        const py = ((t.y - scroll * t.depth * 0.15) % (height + 80) + height + 80) % (height + 80) - 40
        const [r, g, b] = t.accent ? ACCENT : MUTED
        ctx.font = `${t.size}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${t.alpha})`
        ctx.fillText(t.text, px, py)
      }
    }

    const onMove = (e) => {
      mouse.tx = (e.clientX / width - 0.5) * 2
      mouse.ty = (e.clientY / height - 0.5) * 2
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    // gsap.ticker se pausa solo cuando la pestaña no está visible.
    gsap.ticker.add(draw)

    return () => {
      gsap.ticker.remove(draw)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="code-bg" aria-hidden="true" />
      <div className="code-bg__glow" aria-hidden="true" />
    </>
  )
}
