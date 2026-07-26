import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.config';
import { UnauthorizedError, ForbiddenError } from '../errors/app-error';

// ─── JWT Payload Interface ────────────────────────────────
export interface JwtPayload {
  sub: string;
  tenantId: string;
  role: 'CUSTOMER' | 'VENDOR_OPERATOR' | 'VENDOR_MANAGER' | 'TENANT_ADMIN' | 'SUPER_ADMIN';
  vendorIds?: string[];
}

// ─── Express Type Augmentations ───────────────────────────
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: JwtPayload;
      requestId?: string;
    }
  }
}

// ─── JWT Authentication Middleware ────────────────────────
export function authMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new UnauthorizedError('Missing or invalid Authorization header'));
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
    req.user = decoded;
    next();
  } catch (_err) {
    next(new UnauthorizedError('Token is invalid or expired'));
  }
}

// ─── Firebase ID Token Authentication Middleware ──────────
export function firebaseAuthMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new UnauthorizedError('Missing or invalid Authorization header'));
  }

  const idToken = authHeader.split(' ')[1];

  // Lazy import to avoid circular dependency and allow Firebase to init first
  import('../../config/firebase.config')
    .then(({ firebaseAdmin }) => {
      const admin = firebaseAdmin.initialize();
      return admin.auth().verifyIdToken(idToken);
    })
    .then((decodedToken) => {
      // Map Firebase token to our JwtPayload shape — role will be resolved from DB
      req.user = {
        sub: decodedToken.uid,
        tenantId: '', // Will be resolved by downstream middleware / service
        role: 'CUSTOMER', // Default — resolved from DB lookup
      };
      next();
    })
    .catch((_err) => {
      next(new UnauthorizedError('Firebase ID token is invalid or expired'));
    });
}

// ─── Role-Based Access Control Guard ─────────────────────
export function requireRoles(...allowedRoles: JwtPayload['role'][]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new UnauthorizedError());
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(new ForbiddenError('Insufficient permissions for this operation'));
    }
    next();
  };
}

// ─── Tenant Isolation Guard ──────────────────────────────
export function requireTenant(req: Request, _res: Response, next: NextFunction): void {
  if (!req.user?.tenantId) {
    return next(new ForbiddenError('Tenant context is required for this operation'));
  }
  next();
}
