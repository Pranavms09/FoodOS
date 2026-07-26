import { prisma } from '../../config/database.config';

export interface PaginationOptions {
  page: number;
  limit: number;
}

export interface PaginatedResult<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export abstract class BaseRepository<T> {
  protected readonly prisma = prisma;

  // ─── Abstract CRUD Operations ──────────────────────────
  public abstract findById(id: string): Promise<T | null>;
  public abstract findAll(filter?: Record<string, unknown>): Promise<T[]>;
  public abstract create(data: Partial<T>): Promise<T>;
  public abstract update(id: string, data: Partial<T>): Promise<T>;

  // ─── Soft Delete (default implementation) ──────────────
  // Subclasses can override this for models without deletedAt
  public abstract softDelete(id: string): Promise<T>;

  // ─── Pagination Helper ─────────────────────────────────
  protected buildPaginationMeta(
    total: number,
    options: PaginationOptions,
  ): PaginatedResult<never>['meta'] {
    const totalPages = Math.ceil(total / options.limit);
    return {
      total,
      page: options.page,
      limit: options.limit,
      totalPages,
      hasNextPage: options.page < totalPages,
      hasPreviousPage: options.page > 1,
    };
  }

  // ─── Soft Delete Filter ────────────────────────────────
  // Use this in all queries to exclude soft-deleted records by default
  protected get softDeleteFilter(): { deletedAt: null } {
    return { deletedAt: null };
  }

  // ─── Tenant Scoped Filter ─────────────────────────────
  protected tenantScope(tenantId: string): { tenantId: string } {
    return { tenantId };
  }
}
