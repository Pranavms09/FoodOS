import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().transform(Number).default('4000'),
  WEBSOCKET_PORT: z.string().transform(Number).default('4001'),

  // Database
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),

  // Redis
  REDIS_HOST: z.string().default('localhost'),
  REDIS_PORT: z.string().transform(Number).default('6379'),
  REDIS_PASSWORD: z.string().optional(),

  // Authentication
  JWT_SECRET: z.string().min(16, 'JWT_SECRET must be at least 16 chars'),
  JWT_EXPIRATION: z.string().default('15m'),
  REFRESH_TOKEN_SECRET: z.string().min(16, 'REFRESH_TOKEN_SECRET must be at least 16 chars'),
  REFRESH_TOKEN_EXPIRATION: z.string().default('7d'),

  // CORS
  CORS_ORIGINS: z.string().optional(), // Comma-separated list, e.g. "https://admin.foodos.in,https://foodos.in"

  // Cloudinary (optional for dev)
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),

  // Firebase (optional — uses applicationDefault if not set)
  FIREBASE_SERVICE_ACCOUNT: z.string().optional(),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error('❌ Invalid environment variables configuration:', parsedEnv.error.format());
  throw new Error('Invalid environment configuration');
}

// ─── Production Safety Guards ──────────────────────────────
if (parsedEnv.data.NODE_ENV === 'production') {
  if (
    parsedEnv.data.JWT_SECRET.includes('change_in_production') ||
    parsedEnv.data.JWT_SECRET.includes('super_secret')
  ) {
    throw new Error(
      'FATAL: Default/placeholder JWT_SECRET detected in production. Set a secure secret.',
    );
  }
  if (
    parsedEnv.data.REFRESH_TOKEN_SECRET.includes('change_in_production') ||
    parsedEnv.data.REFRESH_TOKEN_SECRET.includes('super_secret')
  ) {
    throw new Error(
      'FATAL: Default/placeholder REFRESH_TOKEN_SECRET detected in production. Set a secure secret.',
    );
  }
}

export const env = parsedEnv.data;
