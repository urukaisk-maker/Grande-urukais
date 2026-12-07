# Deploy Guide — Urukais Klick

## 1. Garuda Linux / self-hosted con Docker Compose (recomendado)

Levanta la pila completa en tu máquina: **PostgreSQL + Backend NestJS (:3000) + Panel admin Next.js (:3001)**.

### Requisitos en Garuda (Arch)

```bash
sudo pacman -S --needed docker docker-compose
sudo systemctl enable --now docker
sudo usermod -aG docker "$USER"   # y vuelve a iniciar sesión
```

### Despliegue en un comando

```bash
git pull
./scripts/deploy-garuda.sh            # crea .env.production con secretos aleatorios si no existe
./scripts/deploy-garuda.sh --seed     # opcional: datos demo + usuario admin (imprime la contraseña)
```

El script comprueba Docker, genera los secretos que falten en `.env.production`,
construye las imágenes, aplica las migraciones (`prisma migrate deploy` al
arrancar el backend) y espera a que `http://localhost:3000/api/v1/health`
responda OK.

URLs locales:

| Servicio | URL |
|---|---|
| Panel admin | http://localhost:3001 |
| Urukais.com (Astro + nginx) | http://localhost:4321 |
| API | http://localhost:3000/api/v1 |
| Health | http://localhost:3000/api/v1/health |
| Swagger | http://localhost:3000/api/v1/docs (solo con `SWAGGER_ENABLED=true`) |

Parar / logs:

```bash
docker compose -f docker-compose.prod.yml --env-file .env.production down
docker compose -f docker-compose.prod.yml --env-file .env.production logs -f
```

> **Seguridad:** por defecto todo escucha en `localhost` y PostgreSQL solo en
> `127.0.0.1`. Si ejecutas el seed, define `SEED_ADMIN_PASSWORD` en
> `.env.production` (el script la genera e imprime una si está vacía): en
> producción nunca se crean usuarios con contraseñas conocidas.

### Acceso desde el móvil en tu red local (LAN)

Para probar la app Flutter en un teléfono real contra tu Garuda:

1. Averigua la IP local de tu PC: `ip -4 addr show` (p. ej. `192.168.1.50`).
2. En `.env.production` cambia:
   - `CORS_ORIGIN=http://192.168.1.50:3001`
   - `NEXT_PUBLIC_API_URL=http://192.168.1.50:3000/api/v1`
3. Publica el backend también en la LAN — edita `docker-compose.prod.yml`:
   `ports: ["3000:3000"]` en `backend` y `["3001:3001"]` en `admin`
   (sin el prefijo `127.0.0.1:`), y re-despliega con el script.
4. Compila la app con `--dart-define=API_BASE_URL=http://192.168.1.50:3000`.

En el emulador Android la IP del host es `10.0.2.2`:
`--dart-define=API_BASE_URL=http://10.0.2.2:3000`.

---

## 2. Backend en la nube (Render / Railway)

### Render

El repo incluye `render.yaml` (Blueprint): crea el servicio web desde el
Dockerfile de `backend/` y una base PostgreSQL, e inyecta `DATABASE_URL` y los
secretos JWT generados automáticamente.

### Railway / VPS genérico

1. Nuevo proyecto desde el repo de GitHub.
2. Añade un servicio PostgreSQL.
3. Variables (ver tabla de abajo): `DATABASE_URL`, `JWT_SECRET`,
   `JWT_REFRESH_SECRET` (mín. 32 caracteres), `CORS_ORIGIN`.
4. Comando de arranque: `npx prisma migrate deploy && node dist/main.js`
   (el Dockerfile ya lo hace en su `CMD`).

---

## 3. Panel admin (Vercel)

1. Push del código a GitHub.
2. En Vercel: **Add New Project** → importa el repo.
3. **Root directory**: `admin` · Framework preset: Next.js.
4. Variable de entorno:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend-url.com/api/v1
   ```
5. Deploy. (No hace falta ningún `vercel.json`: la configuración vive en
   `admin/next.config.mjs`.)

En el VPS/Garuda el admin se despliega con el mismo `docker-compose.prod.yml`
(imagen `admin/Dockerfile`); `NEXT_PUBLIC_API_URL` se pasa como *build arg*,
así que debe ser la URL pública que verá el navegador.

---

## 4. Flutter App (Mobile)

```bash
cd frontend
flutter pub get

# Desarrollo en escritorio/web o iOS simulator (localhost = tu PC)
flutter run --dart-define=API_BASE_URL=http://localhost:3000

# Emulador Android (localhost sería el propio emulador)
flutter run --dart-define=API_BASE_URL=http://10.0.2.2:3000

# APK de producción
flutter build apk --release --dart-define=API_BASE_URL=https://your-backend-url.com
```

---

## Environment Variables Summary

| Variable | Description | Example |
|---|---|---|
| `DATABASE_URL` | Cadena de conexión PostgreSQL (la usa Prisma) | `postgresql://user:pass@host:5432/db?schema=public` |
| `DATABASE_USER` / `DATABASE_PASSWORD` / `DATABASE_NAME` | Solo para el compose local: crean el contenedor PG y componen `DATABASE_URL` | `urukais` / `strong_password` / `urukais_db` |
| `JWT_SECRET` | Secreto JWT (mín. 32 caracteres, obligatorio) | `openssl rand -hex 32` |
| `JWT_REFRESH_SECRET` | Secreto de refresh tokens (mín. 32, obligatorio) | `openssl rand -hex 32` |
| `JWT_EXPIRES_IN` / `JWT_REFRESH_EXPIRES_IN` | Caducidad de tokens | `15m` / `7d` |
| `CORS_ORIGIN` | Orígenes permitidos (separados por comas) | `https://your-admin.vercel.app` |
| `NEXT_PUBLIC_API_URL` | URL pública de la API para el admin | `https://api.yoursite.com/api/v1` |
| `SWAGGER_ENABLED` | Exponer `/api/v1/docs` (def. `true` solo fuera de producción) | `false` |
| `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` / `STRIPE_PUBLISHABLE_KEY` | Stripe (opcional; sin claves se usan pagos mock) | `sk_live_…` |
| `SEED_ADMIN_PASSWORD` / `SEED_DEMO_PASSWORD` | Contraseñas iniciales del seed (obligatorias en producción para crear esos usuarios) | — |

El backend **falla al arrancar** si faltan `DATABASE_URL` o los secretos JWT:
no hay valores por defecto en producción.

---

## Stripe Webhook Setup

For local development:
```bash
stripe listen --forward-to localhost:3000/api/v1/payments/stripe/webhook
```

For production, add webhook endpoint in Stripe Dashboard:
- **URL**: `https://your-backend.com/api/v1/payments/stripe/webhook`
- **Events**: `payment_intent.succeeded`, `payment_intent.payment_failed`
