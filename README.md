# Urukais Klick

![Ciudad futurista con interfaz holográfica de comercio](docs/images/hero-futuristic.jpg)

> Aplicación completa — Frontend, Backend e Infraestructura.

## Sobre el proyecto

Urukais Klick es una aplicación profesional construida con arquitectura moderna, escalable y orientada a microservicios. Nace de la pasión por convertir ideas en realidad digital.

**Nuestra visión es tu visión.** Somos buenos en imaginar visiones que tú estás imaginando y haremos que esa visión se convierta en realidad. Y lo hacemos bien.

### Identidad visual

Estética futurista cian/violeta de la marca — las mismas imágenes están en
`frontend/assets/images/` para usarlas en la app:

<table>
  <tr>
    <td width="33%"><img src="docs/images/product-headphones-futuristic.jpg" alt="Auriculares futuristas con ondas holográficas"></td>
    <td width="33%"><img src="docs/images/product-smartwatch-futuristic.jpg" alt="Smartwatch futurista con interfaz holográfica"></td>
    <td width="33%"><img src="docs/images/product-sneakers-futuristic.jpg" alt="Zapatillas futuristas con suela luminosa"></td>
  </tr>
</table>

---

## Autor

| | |
|---|---|
| **Nombre** | Manuel Casimiro Carrasco |
| **Rol** | Desarrollador Web |
| **Ubicación** | Plaza Prin, Reus, Tarragona, España |
| **Teléfono** | 622 311 428 |
| **Email** | urukaisk@gmail.com |
| **Idiomas** | Español (nativo), Inglés (avanzado) |
| **GitHub** | [@urukaisk-maker](https://github.com/urukaisk-maker) |

Manuel es un desarrollador web con amplia experiencia en tecnología. Durante su formación se destacó por su dedicación y habilidad para resolver problemas de manera creativa, participando en proyectos y obteniendo certificaciones que complementaron su educación. Disfruta de la lectura, la música y los deportes, y mantiene una constante actualización sobre las últimas tendencias tecnológicas.

---

## Stack Tecnológico

| Capa | Tecnología |
|------|------------|
| **Mobile** | Flutter |
| **Web** | Next.js 14 |
| **Backend API** | NestJS + TypeScript |
| **Base de datos** | PostgreSQL 16 |
| **Caché / Sesiones** | Redis |
| **Búsqueda** | Elasticsearch |
| **Mensajería** | RabbitMQ / Kafka |
| **Almacenamiento** | AWS S3 + CloudFront |
| **Auth** | OAuth2 + JWT |
| **Pagos** | Stripe / Adyen |
| **Notificaciones** | Firebase Cloud Messaging |
| **Infraestructura** | AWS (EKS, RDS, ElastiCache, S3) |
| **Observabilidad** | Prometheus + Grafana + Loki + Tempo |
| **CI/CD** | GitHub Actions + ArgoCD |

---

## Estructura del monorepo

```
urukais-klick/
├── backend/                  # API NestJS (auth, catálogo, pagos)
├── frontend/                 # App Flutter (iOS + Android)
├── admin/                    # Panel administración Next.js 14
├── infra/                    # Terraform + Kubernetes
├── docs/                     # Wireframes, design system, arquitectura
├── docker-compose.yml        # Servicios locales (DB, Cache, MQ)
└── README.md                 # Este archivo
```

---

## Cómo empezar

### Requisitos

- Docker + Docker Compose
- Node.js 20+
- Flutter 3.x
- Git

### Levantar servicios locales (solo infraestructura)

```bash
docker compose -f docker-compose.yml up -d
```

Eso inicia PostgreSQL, Redis y RabbitMQ localmente.

### Despliegue completo en Garuda Linux (Docker Compose)

Pila completa en tu máquina — PostgreSQL + backend (:3000) + admin (:3001):

```bash
# Garuda/Arch, una sola vez:
sudo pacman -S --needed docker docker-compose
sudo systemctl enable --now docker
sudo usermod -aG docker "$USER"   # y reinicia la sesión

git pull
./scripts/deploy-garuda.sh --seed   # genera .env.production con secretos seguros
```

Guía completa en [DEPLOY.md](DEPLOY.md). Para desarrollo sin Docker usa los
comandos de las secciones siguientes (backend en :3000, admin con
`cd admin && npm run dev` en :3001).

### Backend

```bash
cd backend
npm install
# Copia .env.example a .env y ajusta los valores
cp .env.example .env
# Crea la base de datos y aplica migraciones
npx prisma migrate dev --name init
# Inserta datos iniciales (categorías, productos, usuario demo)
npx prisma db seed
# Inicia el servidor en modo desarrollo
npm run start:dev
```

La API estará disponible en `http://localhost:3000/api/v1`.

Documentación Swagger en `http://localhost:3000/api/v1/docs`.

**Usuario demo:** `demo@urukaisklick.com` / `password123`

### Frontend Mobile (Flutter)

```bash
cd frontend
flutter pub get
flutter run
```

---

## Arquitectura

Consulta `docs/ARQUITECTURA_URUKAIS_KLICK.md` para el documento técnico completo.

---

© 2025 Urukais Klick — Manuel Casimiro Carrasco
