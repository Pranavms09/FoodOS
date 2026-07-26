# FoodOS - Infrastructure & Deployment Guide

## Overview
FoodOS is engineered for containerized deployment across cloud infrastructure (AWS / GCP / DigitalOcean) using Docker and Kubernetes / Cloud Run.

## Environment Lifecycle
- **Local Development:** Spin up local PostgreSQL, Redis, and API server via `./scripts/dev.sh`.
- **Staging:** Automatic deployment from `develop` branch to staging cluster (`staging.foodos.app`).
- **Production:** Automated zero-downtime deployment from `main` branch upon approval (`api.foodos.app`).

## Container Blueprint

### Backend Dockerfile Strategy
```dockerfile
# Multi-stage Docker build for backend service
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
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/backend/dist ./dist
EXPOSE 4000
CMD ["node", "dist/main.js"]
```

## CI/CD Pipeline Integration
All deployments are orchestrated via GitHub Actions workflows in [`.github/workflows/`](../.github/workflows):
- `deploy.yml`: Production deployment trigger after linting, testing, and security scanning.

## Environment Variables Configuration
Production secrets are managed via GitHub Secrets and injected at runtime. Refer to [`.env.example`](../.env.example) for the full matrix of mandatory configuration keys.

## Engineering Notes & TODOs
- [ ] Write Helm charts for Kubernetes cluster orchestration.
- [ ] Configure Datadog / Prometheus monitoring and alert triggers for API latency (>200ms).
- [ ] Setup automated database backup validation in staging pipeline.
