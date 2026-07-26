FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY database ./database

RUN npm ci

COPY backend ./backend

RUN npm run build --prefix backend

FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY --from=builder /app/backend/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/backend/dist ./dist

EXPOSE 4000
EXPOSE 4001

CMD ["node", "dist/main.js"]
