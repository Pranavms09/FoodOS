FROM node:20-alpine AS builder

WORKDIR /app

# Copy backend package manifests and install dependencies
COPY backend/package*.json ./
RUN npm ci

# Copy Prisma schema from database/ for client generation
COPY database/schema ./database/schema
RUN npx prisma generate --schema=./database/schema/schema.prisma

# Copy backend source and build
COPY backend/src ./src
COPY backend/tsconfig.json ./
RUN npm run build

# ─── Production Image ────────────────────────────────────
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Copy only production dependencies and built output
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

# Non-root user for security
RUN addgroup --system --gid 1001 foodos && \
    adduser --system --uid 1001 foodos
USER foodos

EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:4000/api/v1/health || exit 1

CMD ["node", "dist/main.js"]
