import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import pinoHttp from 'pino-http';
import crypto from 'crypto';
import swaggerUi from 'swagger-ui-express';
import { env } from './config/env.config';
import { logger } from './config/logger.config';
import { swaggerSpec } from './config/swagger.config';
import { apiRouter } from './routes/index';
import { errorHandlerMiddleware } from './core/errors/error-handler.middleware';
import { NotFoundError } from './core/errors/app-error';

export function createApp(): Application {
  const app = express();

  // ─── Security ───────────────────────────────────────────────
  app.use(helmet());

  // ─── Environment-Aware CORS ─────────────────────────────────
  const corsOrigins = env.CORS_ORIGINS
    ? env.CORS_ORIGINS.split(',').map((o) => o.trim())
    : ['http://localhost:3000'];

  app.use(
    cors({
      origin: env.NODE_ENV === 'production' ? corsOrigins : '*',
      credentials: true,
    }),
  );

  // ─── Body Parsing ──────────────────────────────────────────
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));

  // ─── Request ID Middleware ──────────────────────────────────
  app.use((req: Request, res: Response, next: NextFunction) => {
    const requestId = (req.headers['x-request-id'] as string) || crypto.randomUUID();
    req.requestId = requestId;
    res.setHeader('X-Request-Id', requestId);
    next();
  });

  // ─── Structured Logging ────────────────────────────────────
  app.use(
    pinoHttp({
      logger,
      customProps: (req: Request) => ({
        requestId: req.requestId,
      }),
    }),
  );

  // ─── Documentation ────────────────────────────────────────
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  // ─── API Routes ───────────────────────────────────────────
  app.use('/api/v1', apiRouter);

  // ─── 404 Catch-All ────────────────────────────────────────
  app.use((_req: Request, _res: Response, next: NextFunction) => {
    next(new NotFoundError('The requested endpoint was not found on this server.'));
  });

  // ─── Global Error Handler ─────────────────────────────────
  app.use(errorHandlerMiddleware);

  return app;
}
