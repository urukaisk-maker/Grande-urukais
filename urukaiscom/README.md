# Urukais.com — «Taller abierto futurista»

Web personal de **Manuel Casimiro Carrasco (Urukais)**: portfolio, libro abierto
y contacto. Rediseño con fondo oscuro slate-950, degradados cian→violeta y
tarjetas de cristal (identidad compartida con Urukais Klick), manteniendo los
textos actuales intactos: *a mano y sin plantilla*.

Propuesta y wireframe completos: [`../docs/URUKAISCOM-REDESIGN.md`](../docs/URUKAISCOM-REDESIGN.md)
y mockups en [`../docs/urukaiscom-mockups/`](../docs/urukaiscom-mockups/).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/ (sitio estático)
npm run preview  # previsualiza el build
```

## Estructura

```
src/
  layouts/BaseLayout.astro   SEO/OG, fuentes, reveal on scroll
  components/
    Nav.astro                anuncio del libro + navegación
    Hero.astro               titular, libro 3D en CSS y stats animadas
    BookSection.astro        mapa de 7 niveles, buscador, progreso (localStorage)
    Projects.astro           filtros + tarjetas de proyectos
    About.astro              sobre mí
    Contact.astro            email, newsletter, café, debate Linux
    Footer.astro
  data/
    book.ts                  índice real del libro (38 capítulos, del repo del libro)
    projects.ts              proyectos y enlaces reales
  styles/global.css          tokens de diseño («taller abierto futurista»)
public/
  img/hero-city.jpg          fondo del hero (generada con IA, serie Klick)
```

> **Nota de versiones:** fijado Astro 5 por compatibilidad — Astro 7 exige
> Node ≥22.23.4. Con Node más nuevo se puede subir a Astro 7 sin cambios
> (la API usada aquí es compatible).

## Decisiones adoptadas

- `libro.urukais.com` sigue siendo un sitio separado, con el mismo sistema de
  diseño (unificar = fase 2).
- Prioridad: captar lectores (libro + newsletter); los proyectos actúan como
  prueba viva con puente a su capítulo (`bookLink` en `src/data/projects.ts`).
- El progreso de lectura se guarda solo en el navegador del visitante
  (`localStorage`, clave `urukais-book-progress-v1`), sin backend.

## Despliegue (Docker)

El sitio es estático (`dist/`); en producción lo sirve **nginx** desde el
`Dockerfile` de esta carpeta:

```bash
# Opción A — con la pila completa de Urukais Klick (recomendado en Garuda):
cd .. && ./scripts/deploy-garuda.sh          # levanta todo, incluido este sitio en :4321

# Opción B — solo el sitio:
docker build -t urukaiscom .
docker run -d -p 4321:80 --name urukaiscom urukaiscom
```

Configuración nginx en `nginx.conf` (gzip, caché larga para `/_astro/`,
fallback SPA). Puerto configurable con `URUKAISCOM_PORT` en el
`.env.production` raíz.

## Pendiente (fase siguiente)

- Portada final del libro más fina (hoy: CSS + arte generado) y covers de proyecto definitivas cuando existan capturas reales.
