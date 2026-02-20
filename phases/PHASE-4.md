# Phase 4 — Connecting Systems

**Goal:** Understand how APIs connect different software together — this is the core of what a Solutions Engineer does.

**Suggested time:** Day 9–11

---

## Context

Companies rarely run a single app. The HR system creates a new employee; the communications platform needs to know so it can send a welcome message; the directory needs to show them. **Integrations** are what make that happen: one system calls another’s API, or gets notified when something changes. As a Solutions Engineer, you’ll spend a lot of time explaining how System A can talk to System B — and that almost always involves APIs and events.

**Webhooks** are a way for your API to push events to another system. Instead of the other system constantly asking “any new employees?” (polling), you **call them** when something happens: “We just created employee X — here’s the data.” They give you a URL; you POST to it whenever the relevant event occurs (e.g. `employee.created`, `employee.updated`). That way they get updates in real time without polling. Webhooks are used everywhere: payment systems notifying you of a charge, HR systems notifying you of a new hire, and in employee communications platforms when content is published or updated.

The alternative to webhooks is **polling**: the client repeatedly calls your API (e.g. every 5 minutes) to check for changes. It’s simpler to implement but wasteful and delayed. Webhooks are more efficient and immediate, which is why “we support webhooks” is a common selling point in B2B APIs. You’ll often draw a simple diagram: your app → event happens → your server POSTs to the client’s URL → their system reacts.

---

## Tasks

1. **Build the webhook registration system.** In `webhookService.ts`, implement: `registerWebhook(config: WebhookConfig)`, `listWebhooks()`, and `removeWebhook(url: string)`. Store registrations in memory.

2. **Create POST /api/webhooks and GET /api/webhooks** routes in `notifications.ts` to manage webhook subscriptions.

3. **Add webhook dispatching:** when an employee is created, updated, or deleted, call all registered webhooks for that event. Use `fetch()` to POST the event data to each registered URL. Don’t let a failing webhook break the main operation — wrap each call in try/catch.

4. **To test webhooks,** use a free service like **https://webhook.site** — it gives you a URL that displays incoming requests. Register it as a webhook, then create an employee and watch the event appear.

5. **Consume an external API:** use `fetch()` to call **https://jsonplaceholder.typicode.com/users** and add a **GET /api/external-users** endpoint that returns the data. This shows you being an API *consumer* as well as a *provider*.

6. **Bonus:** add a simple retry mechanism to the webhook dispatcher — if a webhook URL returns a non-200 status, retry once after 2 seconds.

---

## Checkpoint

A prospect asks: “Can Staffbase notify our HR system when we publish a new post?” Explain how webhooks work using your project as a reference. Draw a simple diagram (boxes and arrows) showing the flow.
