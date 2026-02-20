# Phase 1 — What Even Is an API?

**Goal:** Remove the mystery. Understand request/response, HTTP methods, and status codes.

**Suggested time:** Day 1–2

---

## Context

An **API** (Application Programming Interface) is a way for one piece of software to ask another for data or to trigger an action. Think of it like a waiter in a restaurant: you (the client) tell the waiter what you want, the waiter takes that order to the kitchen (the server), and brings back your food (the response). You don’t need to know how the kitchen works — you just use the same “interface” (the menu and the waiter) every time. In the same way, a client (a browser, an app, or another service) sends a **request** to your API; your API does the work and sends back a **response**. The client doesn’t need to know how your code is structured, only how to call the right “menu items” (endpoints) and what to expect back.

A **REST API** is a set of conventions for building these interfaces over the web. “REST” stands for Representational State Transfer. In practice, it means you expose **resources** (like “employees”) as URLs, and clients use **HTTP methods** (GET, POST, PUT, DELETE) to read or change them. For example, `GET /api/employees` means “give me the list of employees,” and `GET /api/employees/123` means “give me the employee with id 123.” Those URLs and methods form a consistent “language” that both humans and machines can follow.

The data you send and receive is usually in **JSON** (JavaScript Object Notation). It’s a simple, text-based format that looks like JavaScript objects: `{ "name": "Jordan", "department": "Engineering" }`. Almost every language and tool can read and write JSON, which is why it’s the common “language” for APIs. When your API returns JSON, the client can parse it and use it in their own application.

---

## Tasks

1. **Open `src/routes/health.ts`** and complete the GET `/health` endpoint so it returns `{ status: "ok", timestamp: <current time> }`. Start the server with `npm run dev` and visit **http://localhost:3000/health** in your browser. Congratulations — you just made your first API endpoint!

2. **Install the "Thunder Client" extension in VS Code** (or download Postman). Make the same GET `/health` request. Notice how you can see the status code (200), headers, and response body clearly. This is how developers test APIs.

3. **Open `src/services/employeeStore.ts`** and implement the `getAll()` method — it should return all employees from the in-memory array (which is pre-loaded with seed data).

4. **Open `src/routes/employees.ts`** and complete the **GET /api/employees** endpoint. It should use `employeeStore.getAll()` and return the employees as JSON.

5. **Test it:** open **http://localhost:3000/api/employees** in your browser **and** in Thunder Client. Notice they return the same thing — a browser making a GET request is no different from any other client.

6. **Complete the GET /api/employees/:id** endpoint. Look at how `req.params.id` gives you the ID from the URL. Return **404** with an error message if the employee doesn’t exist.

---

## Checkpoint

Explain to a friend what happens when someone types a URL into a browser. What is the “request”? What is the “response”? What’s the status code for a successful page load?
