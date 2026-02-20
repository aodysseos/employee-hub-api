# Phase 2 — The Language of REST

**Goal:** Understand the conventions that every API follows — this is the vocabulary you’ll use daily as a Solutions Engineer.

**Suggested time:** Day 3–5

---

## Context

**CRUD** stands for **C**reate, **R**ead, **U**pdate, and **D**elete — the four basic operations on data. In REST APIs, these map to **HTTP methods**: **POST** = Create, **GET** = Read, **PUT** or **PATCH** = Update, and **DELETE** = Delete. So when you see “we have a REST API for employees,” you can assume there are endpoints like: POST to create, GET to read one or many, PUT or PATCH to update, and DELETE to remove. Following these conventions means developers don’t have to read custom docs for every API — they already know what each verb usually does.

Why do these conventions matter? Because they create a shared language. If someone says “we’ll POST the new user to their API,” you know they’re creating a user. If they say “we GET the list and then PATCH the record,” you know they’re reading and then doing a partial update. As a Solutions Engineer, you’ll constantly talk about “calling the POST endpoint” or “getting a 404 on the GET” — this vocabulary is what you’re building here.

There’s a subtle but important difference between **PUT** and **PATCH**. **PUT** typically means “replace the entire resource” with what you send: if you omit a field, it might be cleared. **PATCH** means “update only the fields I send”; the rest of the resource stays as-is. Many APIs use PUT for “full replace” and PATCH for “partial update.” In this project we use PUT for updates; you can later add PATCH if you want to support partial updates only.

---

## Tasks

1. **Implement the `createEmployee()` method** in `employeeStore.ts`. It should generate a unique ID (use `crypto.randomUUID()`), set `isActive` to `true`, and add the employee to the array.

2. **Complete the POST /api/employees route.** It should read the request body (`req.body`), call `createEmployee()`, and return the new employee with status **201**. Test it in Thunder Client — you’ll need to set the body to JSON and add the `Content-Type: application/json` header.

3. **Implement `updateEmployee()`** in the store. It should find the employee by ID, merge the updates, and return the updated employee (or `null` if not found).

4. **Complete PUT /api/employees/:id.** Return **404** if not found, **200** with the updated employee if successful.

5. **Implement `deleteEmployee()`** in the store and complete **DELETE /api/employees/:id.** Return **204** (No Content) on success. Why 204 and not 200? Because there’s nothing to send back — the resource is gone.

6. **Complete the request logger middleware** in `src/middleware/logger.ts`. It should log the HTTP method, URL path, and timestamp for every request. Wire it into `server.ts` (uncomment the line if it’s commented).

7. **Test the full lifecycle** in Thunder Client: Create an employee → Read them back → Update their department → Delete them → Try to GET them (should be 404).

---

## Checkpoint

If someone asked you “what’s a REST API?”, could you explain it using the employee API as an example? Practice explaining what POST, GET, PUT, and DELETE mean without using technical jargon.
