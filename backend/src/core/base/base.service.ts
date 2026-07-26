import { logger } from '../../config/logger.config';
import { prisma } from '../../config/database.config';
import type { PrismaClient } from '@prisma/client';

export abstract class BaseService {
  protected readonly logger = logger;
  protected readonly prisma: PrismaClient = prisma;

  // ─── Transaction Helper ────────────────────────────────
  // Wraps a series of Prisma operations in a single database transaction
  protected async withTransaction<T>(
    fn: (
      tx: Omit<
        PrismaClient,
        '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'
      >,
    ) => Promise<T>,
  ): Promise<T> {
    return this.prisma.$transaction(fn);
  }
}
