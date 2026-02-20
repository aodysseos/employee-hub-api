# Phase 3 — How Real APIs Work

**Goal:** Learn the patterns that come up in every enterprise API conversation — filtering, pagination, validation, and authentication.

**Suggested time:** Day 6–8

---

## Context

Real APIs don’t dump everything in one response. If you have 100,000 employees, returning them all at once would be slow, heavy, and could crash clients. **Pagination** solves this: you return a limited number of results (e.g. 10 or 50) and provide `limit` and `offset` (or `page` and `pageSize`) so the client can ask for “the next batch.” The response usually includes the total count so the client can show “Page 2 of 50.” This pattern is everywhere — product lists, search results, audit logs — and as a Solutions Engineer you’ll often explain how your API’s pagination works.

**Authentication** ensures that only allowed systems or users can call your API. Without it, anyone on the internet could create or delete employees. The simplest form is an **API key**: the client sends a secret value (e.g. in a header like `x-api-key`), and the server checks it before handling the request. If the key is missing, you return **401 Unauthorized**; if it’s wrong, **403 Forbidden**. Real products also use OAuth2, SSO tokens, and other mechanisms, but the idea is the same: verify who’s calling before doing the work.

**Input validation** prevents bugs and security issues. If someone sends `POST /api/employees` with an empty body or missing required fields, your code might throw an error or create bad data. By validating up front — “do I have a non-empty `firstName`, `lastName`, `email`, `department`?” — you can return a clear **400 Bad Request** with a message like “Missing required field: email.” That helps API consumers fix their requests and keeps your data consistent.

---

## Tasks

1. **Add query parameter support** to GET /api/employees. Support filtering by: `?department=engineering`, `?isActive=true`, `?search=john` (searches first and last name). Use `req.query` to read these.

2. **Add pagination:** `?limit=10&offset=0`. Update the response to use the `PaginatedResponse` type so the client knows how many total results exist. Default `limit` to 10, default `offset` to 0.

3. **Add input validation** to POST /api/employees. Check that `firstName`, `lastName`, `email`, and `department` are provided and non-empty. If validation fails, return **400** with a helpful error message explaining what’s missing.

4. **Implement the auth middleware** in `src/middleware/auth.ts`. It should check for an `x-api-key` header and compare it to `API_KEY` in your `.env` file. Return **401** if missing, **403** if wrong. Apply it to all `/api/*` routes in `server.ts` (uncomment the `apiKeyAuth` line).

5. **Implement the error handler middleware** in `src/middleware/errorHandler.ts`. It should catch any errors thrown in route handlers and return a consistent JSON error shape using the `ApiError` type. This prevents your API from ever returning ugly HTML error pages. Uncomment it in `server.ts`.

6. **Test authentication:** try calling your API without the key, with a wrong key, and with the correct key. Each should give a different response.

---

## Checkpoint

A client asks: “How do we make sure only authorised systems can access the API?” Explain API key authentication, and mention that there are also more advanced options like OAuth2 and SSO tokens. You don’t need to implement these — just know they exist.
