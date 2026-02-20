# Phase 5 — Documentation and Demo Skills

**Goal:** Build the skills you’ll use daily — explaining APIs clearly and creating quick demos.

**Suggested time:** Day 12–14

---

## Context

Developers won’t use an API they can’t understand. **API documentation** is what turns your endpoints into something others can integrate with. Good docs answer: What’s the base URL? What headers do I need? What does the request body look like? What will I get back? What errors can I expect? Without that, every integration becomes a guessing game and support tickets pile up. As a Solutions Engineer, you’ll often point clients to the docs and walk them through the first call — so knowing how to write and present docs is as important as writing the code.

**OpenAPI** (formerly Swagger) is an industry standard for describing REST APIs. You write a spec (or generate it from code) that lists every endpoint, its parameters, request/response shapes, and status codes. Tools like **Swagger UI** then turn that spec into an interactive page where you can try the API from the browser. Many vendors offer “Try it” or “API Explorer” pages — that’s usually Swagger UI or something similar. Once you’ve used it, you’ll recognise it everywhere and can suggest “check our /docs” when a client asks how to test the API.

**CORS** (Cross-Origin Resource Sharing) is a browser security feature. When your HTML page is served from one origin (e.g. `http://localhost:3000`) and it uses `fetch()` to call an API on the same host but the browser treats it as a “cross-origin” request, the browser may block it unless the API sends specific headers saying “other origins are allowed.” Tools like Postman or Thunder Client don’t run in a browser, so they don’t enforce CORS. When you build a simple HTML page that calls your API, you’ll hit CORS until you add the right headers (or use the `cors` package in Express). Fixing it is a one-line middleware; understanding *why* it exists is what matters.

---

## Tasks

1. **Create a simple HTML file** (`public/index.html`) that uses `fetch()` to call your API and display employees in a table. Serve it from Express using `express.static('public')`. You’ll hit a CORS issue — figure out what it is, install the `cors` package, and fix it.

2. **Write clear API documentation** in a new file **API-DOCS.md**. For each endpoint, document: the HTTP method and path, what it does in plain English, required headers, request body example (if applicable), success response example, and error response examples.

3. **Install `swagger-jsdoc` and `swagger-ui-express`.** Add JSDoc comments to your routes and serve interactive API docs at **/docs**. This lets anyone explore and test your API from a browser.

4. **Practice your “API demo”:** walk through creating an employee via the Swagger UI, then show the webhook firing to webhook.site, then show the employee appearing on your HTML page. Time yourself — can you do it in under 3 minutes?

5. **Write a one-page “Integration Guide”** (**INTEGRATION-GUIDE.md**) aimed at a technical client. Explain how they would connect their HR system to your API: authentication setup, creating employees via POST, subscribing to webhooks for updates. Write it in the style of a real vendor’s integration documentation.

---

## Checkpoint

You’re in a sales call. The prospect’s IT team asks: “What are the integration options?” Give a 2-minute answer covering: REST API capabilities, authentication, webhooks, and where to find the documentation. If you can do this confidently, you’re ready.
