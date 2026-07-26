import http from 'http';
import { createApp } from './app';
import { env } from './config/env.config';
import { logger } from './config/logger.config';
import { socketGateway } from './core/websockets/socket.gateway';

function bootstrap(): void {
  const app = createApp();
  const server = http.createServer(app);

  socketGateway.initialize(server);

  server.listen(env.PORT, () => {
    logger.info(`🚀 FoodOS Production API Gateway running on port ${env.PORT}`);
    logger.info(`📖 Swagger Documentation available at http://localhost:${env.PORT}/docs`);
  });

  const shutdown = (): void => {
    logger.info('Shutting down FoodOS API server...');
    server.close(() => {
      logger.info('HTTP server closed.');
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

bootstrap();
