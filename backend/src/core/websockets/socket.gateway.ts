import { Server as HttpServer } from 'http';
import { Server as SocketIOServer, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.config';
import { logger } from '../../config/logger.config';
import { JwtPayload } from '../middleware/auth.middleware';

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
    // Parse CORS origins from environment
    const corsOrigins = env.CORS_ORIGINS
      ? env.CORS_ORIGINS.split(',').map((o) => o.trim())
      : ['http://localhost:3000', 'http://localhost:8080'];

    this.io = new SocketIOServer(server, {
      cors: {
        origin: env.NODE_ENV === 'production' ? corsOrigins : '*',
        methods: ['GET', 'POST'],
      },
    });

    // ─── Authentication Middleware ──────────────────────────
    this.io.use((socket: Socket, next) => {
      const token =
        socket.handshake.auth?.token ||
        socket.handshake.headers?.authorization?.replace('Bearer ', '');

      if (!token) {
        return next(new Error('Authentication required: no token provided'));
      }

      try {
        const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
        socket.data.user = decoded;
        next();
      } catch (_err) {
        next(new Error('Authentication failed: token is invalid or expired'));
      }
    });

    // ─── Connection Handler ────────────────────────────────
    this.io.on('connection', (socket: Socket) => {
      const user = socket.data.user as JwtPayload;
      logger.info(
        { socketId: socket.id, userId: user.sub, role: user.role },
        'WebSocket Client Connected',
      );

      // Auto-join tenant room for broadcast isolation
      if (user.tenantId) {
        socket.join(`tenant:${user.tenantId}`);
      }

      socket.on('subscribe:vendor', (data: { vendorId: string }) => {
        if (!data?.vendorId) return;

        // Verify the user has access to this vendor (vendor staff or customer with active order)
        const hasVendorAccess =
          user.role === 'SUPER_ADMIN' ||
          user.role === 'TENANT_ADMIN' ||
          user.role === 'CUSTOMER' || // Customers subscribe for their token status
          (user.vendorIds && user.vendorIds.includes(data.vendorId));

        if (!hasVendorAccess) {
          socket.emit('error', {
            message: 'Access denied: you do not have permission to subscribe to this vendor',
          });
          return;
        }

        socket.join(`vendor:${data.vendorId}`);
        logger.info({ socketId: socket.id, vendorId: data.vendorId }, 'Socket joined vendor room');
      });

      socket.on('disconnect', () => {
        logger.info({ socketId: socket.id, userId: user.sub }, 'WebSocket Client Disconnected');
      });
    });
  }

  public emitToVendor(vendorId: string, event: string, payload: unknown): void {
    if (this.io) {
      this.io.to(`vendor:${vendorId}`).emit(event, payload);
    }
  }

  public emitToTenant(tenantId: string, event: string, payload: unknown): void {
    if (this.io) {
      this.io.to(`tenant:${tenantId}`).emit(event, payload);
    }
  }

  public emitToUser(userId: string, event: string, payload: unknown): void {
    if (this.io) {
      this.io.to(`user:${userId}`).emit(event, payload);
    }
  }

  public getIO(): SocketIOServer {
    return this.io;
  }
}

export const socketGateway = SocketGateway.getInstance();
