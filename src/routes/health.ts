import { Router, Request, Response } from 'express';

export const healthRouter = Router();

/**
 * GET /health — Simple health check endpoint.
 * Returns { status: "ok", timestamp: <current time> }.
 * Used to verify the server is running. No authentication required.
 */
healthRouter.get('/health', (_req: Request, res: Response): void => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});
