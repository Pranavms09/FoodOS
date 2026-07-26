import { prisma } from '../../config/database.config.js';

export abstract class BaseRepository<T> {
  protected readonly prisma = prisma;

  public abstract findById(id: string): Promise<T | null>;
  public abstract findAll(filter?: Record<string, unknown>): Promise<T[]>;
}
