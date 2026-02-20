import type { Request, Response, NextFunction } from 'express';
import type { ApiError } from '../types';

/**
 * Global error handling middleware.
 * Catches any errors thrown in route handlers and returns a consistent JSON shape (ApiError).
 * This prevents the API from ever returning HTML error pages.
 * Signature: (err, req, res, next) — Express recognises 4-arg middleware as error handlers.
 * Hint: res.status(err.status ?? 500).json({ status, message, details }).
 */
export function errorHandler(
  err: Error & { status?: number },
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  // TODO [Phase 3, Task 5]: Send a JSON response using the ApiError shape.
  // Use err.status if present, otherwise 500. Include err.message and optionally err.details.
  res.status(500).json({ status: 500, message: 'Internal Server Error' });
}
