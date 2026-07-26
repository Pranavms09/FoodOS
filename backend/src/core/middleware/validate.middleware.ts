import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { BadRequestError } from '../errors/app-error';

// ─── Body Validation ─────────────────────────────────────
export function validateBody<T>(schema: ZodSchema<T>) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return next(new BadRequestError('Validation failed', 'VALIDATION_ERROR', error.errors));
      }
      next(error);
    }
  };
}

// ─── Query Parameters Validation ─────────────────────────
export function validateQuery<T>(schema: ZodSchema<T>) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      req.query = schema.parse(req.query) as typeof req.query;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return next(
          new BadRequestError('Query validation failed', 'QUERY_VALIDATION_ERROR', error.errors),
        );
      }
      next(error);
    }
  };
}

// ─── Path Parameters Validation ──────────────────────────
export function validateParams<T>(schema: ZodSchema<T>) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      req.params = schema.parse(req.params) as typeof req.params;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return next(
          new BadRequestError(
            'Path parameter validation failed',
            'PARAMS_VALIDATION_ERROR',
            error.errors,
          ),
        );
      }
      next(error);
    }
  };
}

// ─── Unified Validation (body + query + params) ──────────
interface ValidationSchemas {
  body?: ZodSchema;
  query?: ZodSchema;
  params?: ZodSchema;
}

export function validate(schemas: ValidationSchemas) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      if (schemas.params) {
        req.params = schemas.params.parse(req.params) as typeof req.params;
      }
      if (schemas.query) {
        req.query = schemas.query.parse(req.query) as typeof req.query;
      }
      if (schemas.body) {
        req.body = schemas.body.parse(req.body);
      }
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return next(new BadRequestError('Validation failed', 'VALIDATION_ERROR', error.errors));
      }
      next(error);
    }
  };
}
