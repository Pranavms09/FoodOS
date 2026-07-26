import { Router, Request, Response } from 'express';
import { sendSuccess } from '../core/interceptors/response-formatter.interceptor';

const router = Router();

/**
 * @openapi
 * /health:
 *   get:
 *     summary: System Healthcheck
 *     responses:
 *       200:
 *         description: System operational status
 */
router.get('/', (_req: Request, res: Response) => {
  sendSuccess(res, {
    status: 'UP',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

export const healthRouter = router;
