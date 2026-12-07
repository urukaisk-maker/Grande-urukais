# Urukais.com — sitio estático Astro servido con nginx
# Build:  docker build -t urukaiscom .
# Run:    docker run -p 4321:80 urukaiscom   →  http://localhost:4321
# (o vía el docker-compose.prod.yml de la raíz, servicio `urukaiscom`)

FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
