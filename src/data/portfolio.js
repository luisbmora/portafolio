// ✏️ TODO tu contenido vive aquí. Edita este archivo y el sitio se actualiza solo.

export const profile = {
  name: 'Luis Barajas',
  role: 'Desarrollador Full Stack',
  tagline: 'Construyo aplicaciones web y móviles que la gente usa todos los días para hacer trámites y pagos.',
  location: 'Guadalajara, México',
  email: 'moraluis718@gmail.com',
  // WhatsApp: número con lada de país, sin espacios ni signos
  whatsapp: {
    number: '523511477529',
    message: 'Hola Luis, vi tu portafolio y me gustaría platicar sobre un proyecto.',
  },
  cv: '/cv.pdf', // coloca tu CV en /public/cv.pdf
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/luis-barajas-mora-fullstack/' },
    { label: 'GitHub', url: 'https://github.com/luisbmora' },
  ],
}

export const about = {
  paragraphs: [
    'Soy desarrollador Full Stack con más de 4 años creando aplicaciones web y móviles para gobierno y sector privado.',
    'En el Gobierno de Zapopan lidero el desarrollo de PredialApp, la app oficial para consultar y pagar el predial, y definí la arquitectura del nuevo sistema de reclutamiento del servicio militar. Antes desarrollé módulos críticos para la plataforma digital de la Fiscalía del Estado de Baja California.',
    'Me gusta estar en todo el ciclo: entender al usuario, elegir el stack, construir, desplegar en la nube (AWS) y capacitar a quienes usan el sistema.',
  ],
  // ✏️ Si tienes cifras reales (usuarios de PredialApp, personas capacitadas), ponlas aquí.
  stats: [
    { value: '4+', label: 'años de experiencia' },
    { value: 'Web + Móvil', label: 'React, .NET y .NET MAUI' },
    { value: '2', label: 'instituciones de gobierno' },
  ],
}

// Si es privado, describe sin datos sensibles y usa capturas difuminadas.
export const projects = [
  {
    title: 'PredialApp',
    summary: 'App móvil oficial del Gobierno de Zapopan para consultar y pagar el predial, descargar recibos y obtener ayuda.',
    problem: 'Los ciudadanos necesitaban pagar su predial desde el celular, con manejo seguro de datos financieros.',
    result: 'Liderazgo técnico de todo el ciclo: requerimientos, arquitectura, desarrollo y publicación en Android.',
    stack: ['C#', '.NET MAUI', 'Android', 'GitLab'],
    image: '/projects/predialapp.jpg',
    demo: '', // ✏️ link de Google Play si es público
    repo: '',
  },
  {
    title: 'Sistema de Reclutamiento Militar',
    summary: 'Sistema nuevo para gestionar el reclutamiento del servicio militar, diseñado desde cero.',
    problem: 'El proceso operaba sin un sistema dedicado para personal administrativo y reclutas.',
    result: 'Levanté requerimientos con usuarios finales, modelé los flujos y definí el stack tecnológico.',
    stack: ['React', 'Node.js', 'SQL Server'],
    image: '/projects/reclutamiento.jpg',
    demo: '',
    repo: '',
  },
  {
    title: 'Plataforma digital — Fiscalía de Baja California',
    summary: 'Desarrollo y despliegue de módulos críticos para la plataforma digital de la Fiscalía del Estado.',
    problem: 'Módulos de misión crítica que debían ser confiables y fáciles de adoptar por el personal.',
    result: 'Módulos en producción y capacitación técnica al equipo de IT de la Fiscalía.',
    stack: ['Desarrollo web', 'Capacitación'], // ✏️ agrega el stack que usaste
    image: '/projects/fiscalia.jpg',
    demo: '',
    repo: '',
  },
  {
    title: 'Sistemas a la medida (Freelance)',
    summary: 'Plataformas y apps a la medida para empresas locales de telecomunicaciones y de la industria alimentaria.',
    problem: 'Una empresa de telecomunicaciones local necesitaba plataformas y servicios web para su operación, y una empresa del giro de embutidos llevaba el control de entradas y salidas de su personal sin un sistema confiable.',
    result: 'Desarrollé plataformas y servicios para la empresa de telecomunicaciones, y una app interna de registro de entrada y salida de personal que centraliza las asistencias y facilita su consulta.',
    stack: ['Full Stack', 'GitHub'], // ✏️ agrega el stack que usaste
    image: '/projects/freelance.jpg',
    demo: '',
    repo: '',
  },
]

export const skills = [
  { group: 'Backend', items: ['C#', '.NET', 'Node.js', 'PHP', 'APIs REST'] },
  { group: 'Frontend y Móvil', items: ['React', 'JavaScript', '.NET MAUI', 'HTML', 'CSS', 'GSAP'] },
  { group: 'Datos', items: ['SQL Server', 'Modelado de datos'] },
  { group: 'Nube y despliegue', items: ['AWS EC2', 'AWS S3', 'AWS Lambda', 'AWS RDS', 'Vercel'] },
  { group: 'Herramientas y procesos', items: ['Git', 'GitLab', 'GitHub', 'Levantamiento de requerimientos', 'Capacitación'] },
]

export const experience = [
  {
    period: 'May 2025 — Hoy',
    role: 'Desarrollador de Software',
    company: 'Gobierno de Zapopan',
    description: 'Líder técnico de PredialApp (.NET MAUI). Arquitectura del sistema de reclutamiento militar (React, Node.js, SQL Server). Mantenimiento de micrositios en PHP, soporte y capacitación a servidores públicos.',
  },
  {
    period: 'Jun 2024 — May 2025',
    role: 'Desarrollador Full Stack',
    company: 'Freelance',
    description: 'Plataformas y servicios para empresas locales de telecomunicaciones y una app interna de control de asistencia para una empresa de embutidos: definición de alcances, arquitectura, desarrollo y presentación de avances directamente con clientes.',
  },
  {
    period: 'Jul 2022 — May 2024',
    role: 'Desarrollador Web',
    company: 'Yo Contigo IT',
    description: 'Módulos críticos para la plataforma digital de la Fiscalía del Estado de Baja California y sistemas web para empresas. Capacitación técnica y operativa a usuarios.',
  },
]
