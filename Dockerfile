# KitabeWeb-Next — Dokploy (Build Type: Dockerfile)
# Context: KitabeWeb-Next klasörü (Dokploy'da Root Directory = KitabeWeb-Next)

FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --legacy-peer-deps

FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
ARG NEXT_PUBLIC_API_URL=https://api.kitabe.org
ARG NEXT_PUBLIC_SITE_URL=https://kitabe.org
# Build sırasında detay sayfalarını üretirken API rate-limit'ini bypass etmek
# için gereken anahtar(lar). Dokploy bunları build-arg olarak geçmeli.
ARG REVALIDATE_SECRET
ARG SERVER_API_KEY
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV REVALIDATE_SECRET=$REVALIDATE_SECRET
ENV SERVER_API_KEY=$SERVER_API_KEY
RUN npm run optimize-images || true
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/dedupe-redirect-headers.js ./dedupe-redirect-headers.js

USER nextjs
EXPOSE 3000
# Node 20 bir adrese bağlanmayı 250 ms sonra bırakıyor; sunucu yoğunken API istekleri ETIMEDOUT ile düşüyordu.
CMD ["node", "--network-family-autoselection-attempt-timeout=2500", "-r", "./dedupe-redirect-headers.js", "server.js"]
