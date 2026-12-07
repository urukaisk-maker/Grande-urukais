FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

# NEXT_PUBLIC_* variables are inlined at build time — they must point to the
# URL the *browser* will use to reach the API (e.g. http://localhost:3000/api/v1
# when everything runs on the same machine).
ARG NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

RUN npm run build

FROM node:20-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY next.config.mjs ./next.config.mjs

EXPOSE 3001

USER node

CMD ["npx", "next", "start", "-p", "3001", "-H", "0.0.0.0"]
