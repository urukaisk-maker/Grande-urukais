#!/usr/bin/env bash
# ─── Urukais Klick — despliegue en Garuda Linux (Arch) ─────────────────────
#
# Levanta la pila completa con Docker Compose:
#   PostgreSQL 16 · Backend NestJS (:3000) · Panel admin Next.js (:3001)
#
# Uso:
#   ./scripts/deploy-garuda.sh              # despliega (crea .env.production si falta)
#   ./scripts/deploy-garuda.sh --seed       # además inserta datos demo + usuario admin
#   ./scripts/deploy-garuda.sh --install-deps  # instala docker/docker-compose con pacman si faltan
#
# Notas para Garuda:
#   * El script usa `docker compose` (plugin v2). En Arch/Garuda el paquete es
#     `docker-compose` (incluye el plugin) o `docker-buildx` + `docker`.
#   * Si tu usuario no está en el grupo `docker`, añade it once:
#         sudo usermod -aG docker "$USER"   # y vuelve a iniciar sesión
#   * Nada se expone a la LAN: el admin/backend escuchan en localhost y
#     PostgreSQL solo en 127.0.0.1. Para acceso desde el móvil en tu red,
#     consulta la sección «Acceso desde el móvil» de DEPLOY.md.

set -euo pipefail

cd "$(dirname "$0")/.."
ROOT_DIR="$(pwd)"
COMPOSE_FILE="docker-compose.prod.yml"
ENV_FILE="${ROOT_DIR}/.env.production"
SEED=false
INSTALL_DEPS=false

for arg in "$@"; do
  case "$arg" in
    --seed) SEED=true ;;
    --install-deps) INSTALL_DEPS=true ;;
    -h|--help)
      sed -n '2,20p' "$0" | sed 's/^# \{0,1\}//'
      exit 0
      ;;
    *) echo "❌ Opción desconocida: $arg (usa --seed / --install-deps)"; exit 1 ;;
  esac
done

info() { printf '\n\033[1;36m== %s ==\033[0m\n' "$*"; }
ok()   { printf '  ✅ %s\n' "$*"; }
die()  { printf '\n❌ %s\n' "$*" >&2; exit 1; }

# ─── 1. Docker ─────────────────────────────────────────────────────────────
info "Comprobando Docker"
if ! command -v docker >/dev/null 2>&1; then
  if $INSTALL_DEPS && command -v pacman >/dev/null 2>&1; then
    echo "  Instalando Docker con pacman…"
    sudo pacman -S --needed --noconfirm docker docker-compose
  else
    die "Docker no está instalado. Instálalo con:
    sudo pacman -S --needed docker docker-compose
    sudo systemctl enable --now docker
    sudo usermod -aG docker \"\$USER\"   # y vuelve a iniciar sesión"
  fi
fi
ok "docker: $(docker --version)"

docker compose version >/dev/null 2>&1 \
  || die "Falta el plugin 'docker compose' (v2). En Garuda: sudo pacman -S docker-compose"

if ! docker info >/dev/null 2>&1; then
  echo "  El demonio de Docker no responde; intentando arrancarlo con systemd…"
  sudo systemctl enable --now docker || true
  sleep 2
  docker info >/dev/null 2>&1 || die "Docker no arranca. Revisa: sudo systemctl status docker
  Si el error es de permisos: sudo usermod -aG docker \"\$USER\" y reinicia la sesión."
fi
ok "Demonio Docker en marcha"

command -v openssl >/dev/null 2>&1 || die "Falta openssl (lo trae Garuda de serie: sudo pacman -S openssl)"

# ─── 2. .env.production (con secretos generados) ───────────────────────────
info "Configuración (.env.production)"
if [[ ! -f "$ENV_FILE" ]]; then
  cp "${ROOT_DIR}/.env.production.example" "$ENV_FILE"
  gen() { openssl rand -hex 32; }
  sed -i "s/^DATABASE_PASSWORD=.*/DATABASE_PASSWORD=$(gen)/" "$ENV_FILE"
  sed -i "s/^JWT_SECRET=.*/JWT_SECRET=$(gen)/" "$ENV_FILE"
  sed -i "s/^JWT_REFRESH_SECRET=.*/JWT_REFRESH_SECRET=$(gen)/" "$ENV_FILE"
  ok "Creado .env.production con secretos aleatorios nuevos"
  echo "  ⚠️  Guárdalo bien: contiene las contraseñas. Está en .gitignore."
else
  ok ".env.production ya existe — se respeta tal cual"
fi

# Only check real assignments, not comments (the example file mentions
# "change-me" in its instructions).
if grep -v '^[[:space:]]*#' "$ENV_FILE" | grep -q "change-me"; then
  die "Quedan valores 'change-me…' en .env.production. Edítalos antes de desplegar."
fi

env_value() { grep -E "^$1=" "$ENV_FILE" | tail -1 | cut -d= -f2- || true; }
BACKEND_PORT="${BACKEND_PORT:-$(env_value BACKEND_PORT)}"; BACKEND_PORT="${BACKEND_PORT:-3000}"
ADMIN_PORT="${ADMIN_PORT:-$(env_value ADMIN_PORT)}"; ADMIN_PORT="${ADMIN_PORT:-3001}"
URUKAISCOM_PORT="${URUKAISCOM_PORT:-$(env_value URUKAISCOM_PORT)}"; URUKAISCOM_PORT="${URUKAISCOM_PORT:-4321}"

if $SEED && [[ -z "$(env_value SEED_ADMIN_PASSWORD)" ]]; then
  SEED_ADMIN_PASSWORD="$(openssl rand -hex 12)"
  sed -i "s|^SEED_ADMIN_PASSWORD=.*|SEED_ADMIN_PASSWORD=${SEED_ADMIN_PASSWORD}|" "$ENV_FILE"
  echo "  🔑 Contraseña de admin generada para el seed: ${SEED_ADMIN_PASSWORD}"
  echo "     (usuario: admin@urukaisklick.com — guárdala)"
fi

# ─── 3. Levantar la pila ───────────────────────────────────────────────────
info "Construyendo y levantando los contenedores"
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" up --build -d

info "Esperando a que la API responda"
HEALTH_URL="http://localhost:${BACKEND_PORT}/api/v1/health"
for i in $(seq 1 40); do
  if curl -fsS "$HEALTH_URL" >/dev/null 2>&1; then
    ok "API sana en ${HEALTH_URL}"
    break
  fi
  if [[ "$i" == "40" ]]; then
    docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" logs --tail=50 backend || true
    die "La API no ha arrancado a tiempo. Revisa los logs con:
    docker compose -f ${COMPOSE_FILE} logs -f backend"
  fi
  sleep 3
done

# ─── 4. Seed opcional ──────────────────────────────────────────────────────
if $SEED; then
  info "Insertando datos iniciales (seed)"
  # The production image ships Prisma (migrate deploy) but not ts-node, so the
  # seed runs in a throwaway container with ts-node installed on the fly.
  # It must run as root: the image's node_modules is owned by root, so the
  # default `node` user cannot install ts-node (EACCES) and the seed silently
  # never runs — no admin user is created and login is impossible.
  # Invoke ts-node directly instead of `prisma db seed`: Prisma's seed runner
  # spawns `ts-node` by name and fails with ENOENT when node_modules/.bin is
  # not on PATH inside the container. seed.ts is standalone (own PrismaClient).
  # --include=dev is required: the image sets NODE_ENV=production, under
  # which npm silently omits devDependencies ("up to date" and ts-node
  # never lands in node_modules).
  docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" run --rm --user root backend \
    sh -c 'npm install --no-save --include=dev --loglevel=error ts-node@10.9.2 typescript@5.5.4 && ./node_modules/.bin/ts-node prisma/seed.ts'
  ok "Seed aplicado"
fi

# ─── 5. Resumen ────────────────────────────────────────────────────────────
info "Despliegue completado 🎉"
cat <<EOF
  🖥️  Panel admin : http://localhost:${ADMIN_PORT}
  🌐 Urukais.com  : http://localhost:${URUKAISCOM_PORT}
  🔌 API          : http://localhost:${BACKEND_PORT}/api/v1
  ❤️  Health       : ${HEALTH_URL}
  📚 Swagger      : http://localhost:${BACKEND_PORT}/api/v1/docs (solo si SWAGGER_ENABLED=true)

  Logs   : docker compose -f ${COMPOSE_FILE} logs -f
  Parar  : docker compose -f ${COMPOSE_FILE} --env-file .env.production down
  Reiniciar tras un git pull: vuelve a ejecutar este script.
EOF
