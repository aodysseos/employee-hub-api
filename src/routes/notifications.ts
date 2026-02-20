import { Router, Request, Response } from 'express';
import type { WebhookConfig } from '../types';

export const notificationsRouter = Router();

/**
 * Webhook and notification routes (Phase 4).
 * Register webhooks, list them, and (later) receive outbound event dispatches.
 */

// TODO [Phase 4, Task 2]: POST /api/webhooks — register a new webhook (body: WebhookConfig).
notificationsRouter.post('/webhooks', (_req: Request, res: Response): void => {
  res.status(501).json({ message: 'Not implemented — Phase 4' });
});

// TODO [Phase 4, Task 2]: GET /api/webhooks — list all registered webhooks.
notificationsRouter.get('/webhooks', (_req: Request, res: Response): void => {
  res.status(501).json({ message: 'Not implemented — Phase 4' });
});

// Optional: DELETE /api/webhooks — remove a webhook by URL (Phase 4).
// notificationsRouter.delete('/webhooks', ...);

// TODO [Phase 4, Task 5]: GET /api/external-users — fetch from https://jsonplaceholder.typicode.com/users and return the data.
notificationsRouter.get('/external-users', (_req: Request, res: Response): void => {
  res.status(501).json({ message: 'Not implemented — Phase 4' });
});
