import { Response } from 'express';
import { sendSuccess } from '../interceptors/response-formatter.interceptor';

export abstract class BaseController {
  protected ok<T>(res: Response, data: T, meta?: Record<string, unknown>): Response {
    return sendSuccess(res, data, 200, meta);
  }

  protected created<T>(res: Response, data: T, meta?: Record<string, unknown>): Response {
    return sendSuccess(res, data, 201, meta);
  }
}
