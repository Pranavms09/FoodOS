import { Request, Response, NextFunction } from 'express';
import { AppError } from './app-error';
import { logger } from '../../config/logger.config';

export function errorHandlerMiddleware(
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const requestId = req.requestId;

  if (err instanceof AppError) {
    logger.warn(
      { code: err.code, statusCode: err.statusCode, details: err.details, requestId },
      err.message,
    );
    res.status(err.statusCode).json({
      success: false,
      error: {
        code: err.code,
        message: err.message,
        details: err.details,
      },
      requestId,
      timestamp: new Date().toISOString(),
    });
    return;
  }

  logger.error({ error: err, requestId }, 'Unhandled Application Error');
  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected internal server error occurred.',
    },
    requestId,
    timestamp: new Date().toISOString(),
  });
}
