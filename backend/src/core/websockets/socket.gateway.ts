import { Server as HttpServer } from 'http';
import { Server as SocketIOServer, Socket } from 'socket.io';
import { logger } from '../../config/logger.config.js';

export class SocketGateway {
  private static instance: SocketGateway;
  private io!: SocketIOServer;

  private constructor() {}

  public static getInstance(): SocketGateway {
    if (!SocketGateway.instance) {
      SocketGateway.instance = new SocketGateway();
    }
    return SocketGateway.instance;
  }

  public initialize(server: HttpServer): void {
    this.io = new SocketIOServer(server, {
      cors: {
        origin: '*',
        methods: ['GET', 'POST'],
      },
    });

    this.io.on('connection', (socket: Socket) => {
      logger.info(`🔌 WebSocket Client Connected: ${socket.id}`);

      socket.on('subscribe:vendor', (data: { vendorId: string }) => {
        if (data?.vendorId) {
          socket.join(`vendor:${data.vendorId}`);
          logger.info(`Socket ${socket.id} joined room vendor:${data.vendorId}`);
        }
      });

      socket.on('disconnect', () => {
        logger.info(`🔌 WebSocket Client Disconnected: ${socket.id}`);
      });
    });
  }

  public emitToVendor(vendorId: string, event: string, payload: unknown): void {
    if (this.io) {
      this.io.to(`vendor:${vendorId}`).emit(event, payload);
    }
  }
}

export const socketGateway = SocketGateway.getInstance();
