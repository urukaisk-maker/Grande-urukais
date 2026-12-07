FROM node:20-slim AS builder

# openssl is required by the Prisma engines on Debian slim images
RUN apt-get update && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma/

RUN npm ci

COPY . .

RUN npx prisma generate
RUN npm run build

FROM node:20-slim AS production

RUN apt-get update && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma/
# tsconfig is needed so ts-node (used by `prisma db seed`) compiles the seed
# with the project's compiler options inside the production image.
COPY tsconfig.json ./tsconfig.json

# `prisma` is a runtime dependency (see package.json) so that
# `prisma migrate deploy` works in the production image.
RUN npm ci --omit=dev && npx prisma generate

COPY --from=builder /app/dist ./dist

ENV NODE_ENV=production
EXPOSE 3000

USER node

CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main.js"]
