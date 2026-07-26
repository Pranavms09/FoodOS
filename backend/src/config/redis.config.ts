import Redis from 'ioredis';
import { env } from './env.config';

class RedisService {
  private static instance: Redis;

  public static getInstance(): Redis {
    if (!RedisService.instance) {
      RedisService.instance = new Redis({
        host: env.REDIS_HOST,
        port: env.REDIS_PORT,
        password: env.REDIS_PASSWORD || undefined,
        lazyConnect: true,
        retryStrategy(times: number): number {
          return Math.min(times * 100, 3000);
        },
      });
    }
    return RedisService.instance;
  }
}

export const redis = RedisService.getInstance();
