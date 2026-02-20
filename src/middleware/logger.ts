import type { Request, Response, NextFunction } from 'express';

/**
 * Request logging middleware.
 * Logs the HTTP method, URL path, and timestamp for every request.
 * Hint: use console.log with method, path, and something like new Date().toISOString()
 */
export function requestLogger(
  _req: Request,
  _res: Response,
  next: NextFunction
): void {
  // TODO [Phase 2, Task 6]: Log the request method, URL path, and timestamp.
  // Then call next() so the request continues to the route handler.
  next();
}
