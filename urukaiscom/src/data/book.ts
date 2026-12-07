/**
 * Datos del libro — «El libro del desarrollador web» (libro.urukais.com)
 *
 * TODO: sustituir los títulos de ejemplo por el índice real del libro.
 * Totales reales de la portada: 38 capítulos · 7 niveles · 38 ejercicios · 32 diagramas.
 * Al cambiar un capítulo aquí, el mapa, el buscador y el progreso se actualizan solos.
 */

export interface Chapter {
  title: string;
  kind: 'Teoría' | 'Ejercicio' | 'Diagrama';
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

export const bookLevels: BookLevel[] = [
  {
    id: 1,
    name: 'HTML · Primeros pasos',
    tagline: 'La primera etiqueta hasta tu primera página publicada.',
    chapters: [
      { title: 'La primera etiqueta', kind: 'Teoría' },
      { title: 'Estructura de una página', kind: 'Teoría' },
      { title: 'Textos, enlaces e imágenes', kind: 'Diagrama' },
      { title: 'Formularios que funcionan', kind: 'Ejercicio' },
      { title: 'Accesibilidad desde el día uno', kind: 'Teoría' },
      { title: 'Tu primera página publicada', kind: 'Ejercicio' },
    ],
  },
  {
    id: 2,
    name: 'CSS · Forma y estilo',
    tagline: 'Layouts que encajan y diseño que se adapta a cualquier pantalla.',
    chapters: [
      { title: 'Selectores y cascada', kind: 'Teoría' },
      { title: 'Box model sin miedo', kind: 'Diagrama' },
      { title: 'Flexbox en la práctica', kind: 'Ejercicio' },
      { title: 'Grid: layouts que encajan', kind: 'Ejercicio' },
      { title: 'Variables y temas', kind: 'Teoría' },
      { title: 'Diseño responsive', kind: 'Ejercicio' },
    ],
  },
  {
    id: 3,
    name: 'JavaScript · Cobrar vida',
    tagline: 'Eventos, DOM y APIs reales sin frameworks.',
    chapters: [
      { title: 'Variables y tipos', kind: 'Teoría' },
      { title: 'Funciones y eventos', kind: 'Teoría' },
      { title: 'El DOM como lienzo', kind: 'Diagrama' },
      { title: 'Fetch y APIs reales', kind: 'Ejercicio' },
      { title: 'Estado sin frameworks', kind: 'Teoría' },
      { title: 'Proyecto: tu primera app', kind: 'Ejercicio' },
    ],
  },
  {
    id: 4,
    name: 'Herramientas del oficio',
    tagline: 'Terminal, Git y npm: el taller completo.',
    chapters: [
      { title: 'Terminal sin miedo', kind: 'Teoría' },
      { title: 'Git: guardar y viajar en el tiempo', kind: 'Diagrama' },
      { title: 'npm y módulos', kind: 'Teoría' },
      { title: 'Estructura de proyectos', kind: 'Teoría' },
      { title: 'Depurar como un profesional', kind: 'Ejercicio' },
    ],
  },
  {
    id: 5,
    name: 'Back-end y datos',
    tagline: 'Node.js, APIs y bases de datos de verdad.',
    chapters: [
      { title: 'Node.js en marcha', kind: 'Teoría' },
      { title: 'APIs con Express', kind: 'Ejercicio' },
      { title: 'SQLite: tu primera base de datos', kind: 'Diagrama' },
      { title: 'PostgreSQL en serio', kind: 'Teoría' },
      { title: 'Autenticación sin humo', kind: 'Ejercicio' },
    ],
  },
  {
    id: 6,
    name: 'Full-stack moderno',
    tagline: 'Server Components, Docker y despliegues que no se rompen.',
    chapters: [
      { title: 'Server Components', kind: 'Teoría' },
      { title: 'Rutas y datos en el servidor', kind: 'Diagrama' },
      { title: 'Formularios y validación', kind: 'Ejercicio' },
      { title: 'Docker desde cero', kind: 'Ejercicio' },
      { title: 'Despliegues que no se rompen de madrugada', kind: 'Teoría' },
    ],
  },
  {
    id: 7,
    name: 'Más allá',
    tagline: 'Rendimiento, edge y tu camino a partir de aquí.',
    chapters: [
      { title: 'Rendimiento web medible', kind: 'Teoría' },
      { title: 'Edge computing', kind: 'Diagrama' },
      { title: 'Accesibilidad avanzada', kind: 'Teoría' },
      { title: 'Publicar y mantener', kind: 'Ejercicio' },
      { title: 'Tu camino a partir de aquí', kind: 'Teoría' },
    ],
  },
];

export const totalChapters = bookLevels.reduce((acc, l) => acc + l.chapters.length, 0);
