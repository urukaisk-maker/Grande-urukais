# Rediseño de Urukais.com — «Taller abierto futurista»

Propuesta cerrada (mockups + wireframe). **Sin código todavía**: este documento
fija el diseño; la implementación es la fase siguiente, tras aprobación.

## Concepto

Fondo oscuro slate-950 con degradados cian→violeta y tarjetas de cristal (la
identidad ya creada para Urukais Klick), manteniendo intacta la voz de Manuel:
*"a mano y sin plantilla"*, *"sin humo, con el código a la vista"*. Futurista en
la forma, artesanal en el tono.

## Decisiones adoptadas (recomendadas y aprobadas)

| Decisión | Elección |
|---|---|
| Libro | `libro.urukais.com` sigue separado, con el mismo sistema de diseño (unificar = fase 2) |
| Tecnología | Astro (Markdown/MDX para capítulos, sitio estático rápido) |
| Prioridad | Captar lectores: libro + newsletter primero; proyectos como prueba viva |
| Tono visual | Oscuro futurista con acentos neón, textos actuales intactos |

## Mockups

| Vista | Archivo | Qué enseña |
|---|---|---|
| Hero | `docs/urukaiscom-mockups/mockup-hero.jpg` | Titular + libro 3D con paneles holográficos + doble CTA |
| El libro | `docs/urukaiscom-mockups/mockup-libro.jpg` | Mapa de los 7 niveles, buscador y progreso por nivel |
| Proyectos | `docs/urukaiscom-mockups/mockup-proyectos.jpg` | Filtros + tarjetas glass con imagen, tags y CTA |

> Los textos dentro de los mockups son de maqueta (generados). En la web real
> irán los textos actuales de urukais.com, sin tocar.

## Wireframe sección a sección

### 0. Barra superior
- Logo «U.» + Urukais · Enlaces: El libro · Proyectos · Sobre mí · Hablemos
- CTA fijo con degradado: **Leer el libro**
- Anuncio fino superior: «📖 Libro abierto · 38 capítulos · gratis»

### Hero
- Izquierda: titular actual (*La web se construye. Y se explica.*), subtítulo
  actual, chips (Desarrollo web · Aprendizaje abierto · Código abierto)
- CTAs: **Conocer el libro ↘** (primario) · **Ver proyectos ↘** (secundario)
- Derecha: portada 3D del libro flotando con paneles holográficos
  (la portada final se compone en código/CSS, no la imagen de IA)
- Debajo: cinta de stats — 38 capítulos · 7 niveles · 38 ejercicios · 32 diagramas
  (contadores animados al hacer scroll)

### 01 · El libro (sección protagonista)
- Titular: *El libro del desarrollador web* + frase actual
  («Una guía hecha para usarla, no para venderte humo»)
- **Mapa de ruta**: los 7 niveles como nodos conectados (ver mockup-libro);
  al elegir nivel se listan sus capítulos con tipo (teoría/ejercicio/diagrama)
- **Buscador de capítulos** por título y nivel
- **Capítulo de muestra**: lectura inmediata del cap. 1, sin registro
- **Progreso del lector**: marcar capítulos leídos (localStorage, sin backend)
  con anillos de progreso por nivel
- Captación: «Un capítulo explicado al mes» → newsletter (Substack ya existente)
- Puente inverso: cada capítulo enlaza a la demo/proyecto relacionado

### 02 · Trabajo seleccionado (proyectos)
- Filtros: Todos · Producto personal · Herramientas IA · Audio en la web · Experimentos
- Tarjetas glass: imagen, título, descripción actual, tags, enlace a la demo
- **Puente al libro**: línea «Lo que aprendí aquí → capítulo N»
  (Pardo Agenda, La Colmena, Urukais Music + lista secundaria: El Niño,
  Centro de Mando Gamer, Portfolio/GameVerse/Klick Social)

### 03 · Sobre mí
- Foto/avatar, texto actual íntegro, bloque «Base / Enfoque / Herramientas / Idiomas»
- Detalles personales (Pardo, heavy metal) como notas con carácter
- Cita destacada: *Sin humo. Con ejemplos que funcionan y el código a la vista.*

### 04 · Hablemos
- Tarjetas de contacto con CTA propio: Escríbeme (email) · Newsletter ·
  Invítame un café · Debate sobre Linux y desarrollo
- Respuesta en 1–2 días (texto actual)

### Footer
- «U. © 2026 Manuel Casimiro Carrasco · Hecho en Reus a mano y sin plantilla 🐸»
- Enlaces: Libro · Portfolio · GitHub · Newsletter · YouTube · Email

## Sistema de diseño

- **Color**: slate-950 fondo · cian (#22d3ee) → violeta (#8b5cf6) degradados ·
  cristal `white/5–10` con blur y borde `cyan-300/20` · texto slate-100/400
- **Tipografía**: display con carácter para titulares + sans legible + mono
  para etiquetas de código/nivel
- **Movimiento**: reveals suaves al hacer scroll, glow en hover;
  `prefers-reduced-motion` respetado siempre
- **Rendimiento**: sitio estático, imágenes optimizadas, sin frameworks JS
  pesados (Astro islands solo donde haya interactividad: buscador, filtros,
  progreso de lectura)
- **Accesibilidad**: contraste AA sobre oscuro, foco visible, navegación por
  teclado en mapa/filtros/buscador, textos alternativos reales

## Promoción del libro (mecánicas)

1. Anuncio permanente en la barra superior + CTA en nav y hero.
2. Capítulo de muestra sin fricción (cap. 1 abierto).
3. Progreso de lectura en el navegador (vuelta del lector).
4. Newsletter como imán: capítulo del mes + PDF del cap. 1.
5. Puentes proyecto↔capítulo en ambos sentidos.
6. «Escribiendo el libro»: registro público de capítulos nuevos.
7. Tarjetas Open Graph futuristas por capítulo (al compartir, se reconoce la marca).

## Fase siguiente (tras aprobación)

1. Esqueleto Astro con tokens, layout y las 5 secciones (sin contenidos finos).
2. Portada del libro compuesta en CSS + imágenes de proyecto definitivas.
3. Mapa de niveles + buscador + progreso (islands).
4. Despliegue (el mismo esquema Docker/VPS o estático que el resto de proyectos).
