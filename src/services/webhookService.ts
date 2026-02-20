import type { WebhookConfig } from '../types';

/**
 * Webhook registration and dispatch (Phase 4).
 * Store webhook configs in memory and POST event payloads to registered URLs when employees change.
 */

// TODO [Phase 4, Task 1]: In-memory store for webhook configs (e.g. array or map).

/**
 * Register a webhook. Store the config so we can call the URL when the event happens.
 */
export function registerWebhook(_config: WebhookConfig): void {
  // TODO [Phase 4, Task 1]: Add config to store.
}

/**
 * Return all registered webhooks.
 */
export function listWebhooks(): WebhookConfig[] {
  // TODO [Phase 4, Task 1]: Return stored configs.
  return [];
}

/**
 * Remove a webhook by URL.
 */
export function removeWebhook(_url: string): void {
  // TODO [Phase 4, Task 1]: Remove from store.
}

/**
 * Notify all webhooks subscribed to the given event with the payload.
 * Use fetch() to POST to each URL. Wrap in try/catch so one failure doesn't break others.
 * TODO [Phase 4, Task 3]: Implement dispatch; call from employee routes on create/update/delete.
 */
export async function dispatchWebhooks(
  _event: WebhookConfig['event'],
  _payload: object
): Promise<void> {
  // TODO [Phase 4, Task 3]: Loop registered webhooks for this event, fetch(POST url, { body: JSON.stringify(payload) }).
}
