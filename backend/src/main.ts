import http from 'http';
import { createApp } from './app';
import { env } from './config/env.config';
import { logger } from './config/logger.config';
import { prisma } from './config/database.config';
import { redis } from './config/redis.config';
import { socketGateway } from './core/websockets/socket.gateway';

function bootstrap(): void {
  const app = createApp();
  const server = http.createServer(app);

  socketGateway.initialize(server);

  server.listen(env.PORT, () => {
    logger.info(`🚀 FoodOS Production API Gateway running on port ${env.PORT}`);
    logger.info(`📖 Swagger Documentation available at http://localhost:${env.PORT}/docs`);
  });

  // ─── Graceful Shutdown ──────────────────────────────────────
  const shutdown = async (): Promise<void> => {
    logger.info('Shutting down FoodOS API server...');

    server.close(async () => {
      logger.info('HTTP server closed.');

      try {
        await prisma.$disconnect();
        logger.info('Prisma database connection closed.');
      } catch (err) {
        logger.error(err, 'Error disconnecting Prisma.');
      }

      try {
        await redis.quit();
        logger.info('Redis connection closed.');
      } catch (err) {
        logger.error(err, 'Error disconnecting Redis.');
      }

      process.exit(0);
    });

    // Force exit if graceful shutdown hangs beyond 15 seconds
    setTimeout(() => {
      logger.fatal('Forced shutdown after timeout.');
      process.exit(1);
    }, 15_000).unref();
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);

  // ─── Critical Process Error Handlers ────────────────────────
  process.on('unhandledRejection', (reason: unknown) => {
    logger.fatal({ reason }, 'Unhandled Promise Rejection — initiating shutdown');
    shutdown();
  });

  process.on('uncaughtException', (error: Error) => {
    logger.fatal({ error }, 'Uncaught Exception — initiating shutdown');
    shutdown();
  });
}

bootstrap();
