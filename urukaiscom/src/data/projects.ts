/**
 * Proyectos reales de urukais.com — textos y enlaces actuales.
 * `bookLink` es el puente proyecto → capítulo del libro (completar con el
 * capítulo real de cada proyecto cuando se revise el índice).
 */

export type ProjectCategory = 'personal' | 'ia' | 'audio' | 'experimento';

export interface Project {
  name: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  url: string;
  tags: string[];
  lesson: string;
  bookLink?: string;
  gradient: string;
  image?: string;
}

export const projectFilters: { id: ProjectCategory | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'personal', label: 'Producto personal' },
  { id: 'ia', label: 'Herramientas IA' },
  { id: 'audio', label: 'Audio en la web' },
  { id: 'experimento', label: 'Experimentos' },
];

export const projects: Project[] = [
  {
    name: 'Pardo Agenda',
    category: 'personal',
    categoryLabel: 'Producto personal · Hoy · a tu ritmo',
    description:
      'Agenda personal con mascota virtual: diario, hábitos, notas y organización diaria. Tu constancia alimenta a Pardo.',
    url: 'https://pardo-agenda.vercel.app/',
    tags: ['Productividad', 'Juego'],
    lesson: 'Hábitos en curso, un poco cada día.',
    gradient: 'from-cyan-500/40 via-sky-600/20 to-violet-600/40',
    image: '/img/project-pardo.jpg',
  },
  {
    name: 'La Colmena',
    category: 'ia',
    categoryLabel: 'Catálogo abierto · Herramientas IA',
    description:
      'Un catálogo de herramientas para agentes de IA: 117 fichas con categorías, licencia, estrellas y búsqueda.',
    url: 'https://la-colmena-beige.vercel.app/',
    tags: ['Datos', 'Búsqueda', 'IA'],
    lesson: '117 fichas abiertas, sin registro.',
    gradient: 'from-amber-500/40 via-orange-600/20 to-violet-600/40',
    image: '/img/project-colmena.jpg',
  },
  {
    name: 'Urukais Music',
    category: 'audio',
    categoryLabel: 'Audio en la web · APIs y código',
    description:
      'Explorador de APIs musicales con reproductor, menús desplegables y un blog técnico sobre audio y MIDI.',
    url: 'https://thriving-otter-cc1e25.netlify.app/',
    tags: ['Audio', 'APIs', 'MIDI'],
    lesson: 'Un laboratorio de audio en la web.',
    gradient: 'from-violet-500/40 via-fuchsia-600/20 to-cyan-500/40',
    image: '/img/project-music.jpg',
  },
];

export const moreProjects = [
  {
    label: 'Experiencia',
    name: 'El Niño',
    description: 'Una experiencia gamer para un cumpleaños: misiones, reproductor y sorpresas.',
    url: 'https://plataforma-el-ni-o.vercel.app/',
  },
  {
    label: 'Micro-frontend',
    name: 'Centro de Mando Gamer',
    description: 'Panel de control con Vite y Module Federation.',
    url: 'https://centro-mando-gamer-el-nino-mmcq.vercel.app/',
    codeUrl: 'https://github.com/urukaisk-maker/centro-mando-gamer-el-nino',
  },
  {
    label: 'Portfolio',
    name: 'Otros proyectos',
    description: 'GameVerse, Klick Social y sitios de salud y seguridad.',
    url: 'https://urukais-portafolio.vercel.app/',
  },
  {
    label: 'Open source',
    name: 'Experimentos',
    description: 'PWAs, pruebas de concepto y código abierto.',
    url: 'https://github.com/urukaisk-maker',
  },
];
