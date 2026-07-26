#!/usr/bin/env bash
# ==============================================================================
# FoodOS Monorepo Setup Script
# Description: Provisions local development environment and verifies dependencies
# ==============================================================================

set -e

GREEN='\033[0;32m'
NC='\033[0m' # No Color

echo -e "${GREEN}[FoodOS] Setting up FoodOS Development Environment...${NC}"

# Check Node.js version
if command -v node >/dev/null 2>&1; then
    echo -e "${GREEN}✓ Node.js version: $(node -v)${NC}"
else
    echo -e "${GREEN}⚠️ Node.js is not installed. Please install Node.js >= 20.x${NC}"
fi

# Check Flutter SDK
if command -v flutter >/dev/null 2>&1; then
    echo -e "${GREEN}✓ Flutter version: $(flutter --version | head -n 1)${NC}"
else
    echo -e "${GREEN}⚠️ Flutter SDK is not installed. Please install Flutter for apps/mobile-app${NC}"
fi

# Copy default environment file if missing
if [ ! -f ".env" ]; then
    echo -e "${GREEN}[FoodOS] Creating .env from .env.example...${NC}"
    cp .env.example .env
fi

echo -e "${GREEN}[FoodOS] Setup completed successfully! Run './scripts/dev.sh' to start development.${NC}"
