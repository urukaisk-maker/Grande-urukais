/**
 * Datos del libro — «El libro del desarrollador web» (libro.urukais.com)
 *
 * Índice REAL extraído del repositorio
 * github.com/urukaisk-maker/Libro-desarrollador-Web-Urukais- (docs/capitulos/):
 * 38 capítulos en 7 niveles. Cada capítulo enlaza a su URL publicada.
 * Si el libro cambia, regenerar desde los H1 de docs/capitulos/*.md.
 */

export interface Chapter {
  num: string;
  title: string;
  slug: string;
}

export interface BookLevel {
  id: number;
  name: string;
  tagline: string;
  chapters: Chapter[];
}

export const bookStats = [
  { value: 38, label: 'capítulos' },
  { value: 7, label: 'niveles' },
  { value: 38, label: 'ejercicios resueltos' },
  { value: 32, label: 'diagramas' },
];

export function chapterUrl(ch: Chapter): string {
  return `https://libro.urukais.com/capitulos/${ch.slug}/`;
}

const c = (num: string, title: string, slug: string): Chapter => ({ num, title, slug });

export const bookLevels: BookLevel[] = [
  {
    id: 1,
    name: 'Principiante',
    tagline: 'HTML, CSS, JavaScript, responsive y formularios. Empieza sin instalar nada.',
    chapters: [
      c('01', 'Introducción al desarrollo web', '01-introduccion'),
      c('02', 'HTML básico', '02-html-basico'),
      c('03', 'CSS básico', '03-css-basico'),
      c('04', 'JavaScript esencial', '04-javascript'),
      c('05', 'Diseño Responsive', '05-responsive'),
      c('06', 'Formularios HTML', '06-formularios'),
    ],
  },
  {
    id: 2,
    name: 'Intermedio',
    tagline: 'Git, APIs, despliegue y tu portfolio publicado.',
    chapters: [
      c('07', 'Git y control de versiones', '07-git'),
      c('08', 'Consumo de APIs con fetch', '08-apis'),
      c('09', 'Despliegue', '09-despliegue'),
      c('10', 'Proyecto final: portfolio', '10-proyecto-final'),
    ],
  },
  {
    id: 3,
    name: 'Avanzado',
    tagline: 'CSS moderno, JavaScript asíncrono, módulos, accesibilidad y TypeScript.',
    chapters: [
      c('11', 'CSS moderno', '11-css-moderno'),
      c('12', 'JavaScript asíncrono', '12-javascript-asincrono'),
      c('13', 'Módulos y Bundlers', '13-modulos-bundlers'),
      c('14', 'Accesibilidad web', '14-accesibilidad'),
      c('15', 'TypeScript desde cero', '15-typescript'),
    ],
  },
  {
    id: 4,
    name: 'Testing y arquitectura',
    tagline: 'Testing, rendimiento, arquitectura, full-stack y DevOps.',
    chapters: [
      c('16', 'Testing frontend', '16-testing'),
      c('17', 'Rendimiento web', '17-rendimiento'),
      c('18', 'Arquitectura frontend', '18-arquitectura'),
      c('19', 'Full-stack con Node.js', '19-fullstack-node'),
      c('20', 'DevOps para frontend', '20-devops'),
    ],
  },
  {
    id: 5,
    name: 'Frontend moderno e IA',
    tagline: 'Web Components, PWA, WebSockets, animaciones, design systems, seguridad, WASM e IA.',
    chapters: [
      c('21', 'Web Components', '21-web-components'),
      c('22', 'Progressive Web Apps (PWA)', '22-pwa'),
      c('23', 'WebSockets y tiempo real', '23-websockets'),
      c('24', 'Animaciones avanzadas', '24-animaciones'),
      c('25', 'Design systems', '25-design-systems'),
      c('26', 'Seguridad web', '26-seguridad'),
      c('27', 'WebAssembly', '27-webassembly'),
      c('28', 'IA en el frontend', '28-ia-frontend'),
    ],
  },
  {
    id: 6,
    name: 'Fronteras web',
    tagline: 'WebXR y Web3: lo que viene, explicado desde la base.',
    chapters: [
      c('29', 'WebXR', '29-webxr'),
      c('30', 'Web3', '30-web3'),
    ],
  },
  {
    id: 7,
    name: 'Sistemas y producción',
    tagline: 'E2E, Server Components, edge, Docker, GraphQL, micro-frontends, IA generativa y seguridad avanzada.',
    chapters: [
      c('31', 'Testing E2E', '31-testing-e2e'),
      c('32', 'Server Components', '32-server-components'),
      c('33', 'Edge Computing', '33-edge-computing'),
      c('34', 'Docker para frontend', '34-docker'),
      c('35', 'GraphQL', '35-graphql'),
      c('36', 'Micro-frontends', '36-micro-frontends'),
      c('37', 'Introducción a la IA Generativa', '37-ia-generativa'),
      c('38', 'Seguridad Web Avanzada', '38-seguridad-avanzada'),
    ],
  },
];

export const totalChapters = bookLevels.reduce((acc, l) => acc + l.chapters.length, 0);
