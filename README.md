# Portafolio — React + Vite + GSAP

## Arrancar

Este proyecto usa **pnpm** (más seguro frente a paquetes comprometidos). Si no lo tienes:

```bash
npm install -g pnpm@latest
```

Luego:

```bash
pnpm install
pnpm dev
```

La primera vez se crea `pnpm-lock.yaml`: súbelo a GitHub para que Vercel use pnpm con las mismas versiones.

Abre http://localhost:5173

## Dónde editar

| Qué | Archivo |
|---|---|
| Todo tu contenido (textos, proyectos, stack, experiencia, contacto) | `src/data/portfolio.js` |
| Colores y tipografía | variables al inicio de `src/styles/global.css` |
| Título y descripción para Google / LinkedIn | `index.html` |
| CV descargable | `public/cv.pdf` |
| Número y mensaje de WhatsApp | `whatsapp` en `src/data/portfolio.js` |
| Imágenes de proyectos | `public/projects/` (los nombres van en `portfolio.js`) |
| Imagen al compartir el link (1200×630) | `public/og-image.jpg` |

## Animaciones (GSAP)

- **Hero:** el título entra letra por letra con `SplitText` y hace parallax al bajar.
- **Navbar:** se oculta al bajar y reaparece al subir.
- **Secciones:** cualquier elemento con `data-reveal` aparece al entrar en pantalla (`src/hooks/useReveal.js`).
- **Proyectos:** en escritorio la sección se fija y avanza en horizontal (`ScrollTrigger` con `pin`); en celular es una lista vertical.
- **Experiencia:** la línea de la timeline se dibuja con el scroll.
- **Scroll suave:** Lenis, sincronizado con ScrollTrigger.

Todas las animaciones se desactivan si el usuario tiene activado "reducir movimiento" en su sistema (accesibilidad).

## Publicar gratis

1. Sube el proyecto a GitHub.
2. Entra a https://vercel.com, importa el repositorio y dale *Deploy* (detecta Vite solo).
3. Conecta tu dominio (tunombre.dev) desde la configuración del proyecto.
