import type { Request, Response, NextFunction } from 'express';

/**
 * API key authentication middleware.
 * Checks for the x-api-key header and compares it to process.env.API_KEY.
 * - No header or empty → 401 Unauthorized
 * - Wrong value → 403 Forbidden
 * - Correct → call next()
 * Hint: req.get('x-api-key') or req.headers['x-api-key'] gives you the header value.
 */
export function apiKeyAuth(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // TODO [Phase 3, Task 4]: Implement API key check. Return appropriate status and JSON body on failure.
  next();
}
