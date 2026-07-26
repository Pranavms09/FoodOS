import { Router, Request, Response } from 'express';
import { sendSuccess } from '../core/interceptors/response-formatter.interceptor';
import { prisma } from '../config/database.config';
import { redis } from '../config/redis.config';

const router = Router();

/**
 * @openapi
 * /health:
 *   get:
 *     summary: Liveness Check — Is the process running?
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Process is alive
 */
router.get('/', (_req: Request, res: Response) => {
  sendSuccess(res, {
    status: 'UP',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

/**
 * @openapi
 * /health/ready:
 *   get:
 *     summary: Readiness Check — Are dependencies healthy?
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: All dependencies are reachable
 *       503:
 *         description: One or more dependencies are unreachable
 */
router.get('/ready', async (_req: Request, res: Response) => {
  const checks: Record<string, 'OK' | 'FAIL'> = {
    database: 'FAIL',
    redis: 'FAIL',
  };

  try {
    await prisma.$queryRawUnsafe('SELECT 1');
    checks.database = 'OK';
  } catch {
    // Database unreachable
  }

  try {
    const pong = await redis.ping();
    if (pong === 'PONG') {
      checks.redis = 'OK';
    }
  } catch {
    // Redis unreachable
  }

  const allHealthy = Object.values(checks).every((v) => v === 'OK');

  res.status(allHealthy ? 200 : 503).json({
    success: allHealthy,
    data: {
      status: allHealthy ? 'READY' : 'NOT_READY',
      checks,
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    },
  });
});

export const healthRouter = router;
