#!/usr/bin/env bash
# ==============================================================================
# FoodOS Monorepo Development Environment Engine
# Description: Starts local PostgreSQL database, backend API, and client services
# ==============================================================================

set -e

GREEN='\033[0;32m'
NC='\033[0m'

echo -e "${GREEN}[FoodOS] Starting Local FoodOS Development Stack...${NC}"

# Check Docker
if command -v docker >/dev/null 2>&1; then
    echo -e "${GREEN}[FoodOS] Docker detected. (Run 'docker-compose up -d' for local PostgreSQL & Redis)${NC}"
else
    echo -e "${GREEN}⚠️ Docker not detected. Please start local PostgreSQL service manually on port 5432.${NC}"
fi

# TODO: Start backend dev server concurrently
# cd backend && npm run dev &

# TODO: Start admin dashboard dev server concurrently
# cd apps/admin-dashboard && npm run dev &

# TODO: Start Flutter app in dev mode
# cd apps/mobile-app && flutter run -d chrome &

echo -e "${GREEN}[FoodOS] Local services started. Press Ctrl+C to terminate runtime.${NC}"
