# Employee Hub API

A **hands-on learning project** for understanding APIs. You’ll build a small REST API step by step, with tasks that introduce concepts like HTTP methods, authentication, webhooks, and documentation. The project is themed around employee data so it stays relevant to the kind of integrations you’ll talk about as a Solutions Engineer.

---

## Prerequisites

- **Node.js 18+** — [nodejs.org](https://nodejs.org)
- **VS Code** (or another editor) with the **Thunder Client** extension for testing APIs  
  (Alternatively, [Postman](https://www.postman.com/downloads/))

---

## Quick start

```bash
npm install
cp .env.example .env
npm run dev
```

Then open **http://localhost:3000/health** in your browser. You should see a simple JSON response once the health endpoint is working (Phase 1).

---

## How to use this project

The work is split into **5 phases**. Each phase has a markdown file in the `phases/` folder with context, tasks, and a checkpoint. The codebase is **partially implemented**: you’ll find structure and TODOs, and you’ll fill in the logic yourself.

- **Phase 1** — What even is an API? (request/response, first endpoints)  
- **Phase 2** — The language of REST (CRUD, HTTP methods)  
- **Phase 3** — How real APIs work (filtering, pagination, validation, auth)  
- **Phase 4** — Connecting systems (webhooks, consuming external APIs)  
- **Phase 5** — Documentation and demo skills (docs, Swagger, CORS, integration guide)

Aim for **about 2–3 days per phase** if you can. Take the checkpoints seriously: explaining things in your own words (or to a friend) is where the learning sticks.

---

## Learning tips

- **Try things yourself before looking at solutions.** Type the code, run it, break it, fix it. That’s how you build real understanding.
- **Use AI (e.g. Claude, ChatGPT) to *explain* concepts**, not just to write code for you. Ask “why do we use 204 for DELETE?” or “what’s the difference between 401 and 403?” and then implement the idea yourself.
- **Break things on purpose.** Change a status code, remove a header, send invalid JSON. See what happens. Errors and edge cases teach you how APIs really behave.
- **The goal isn’t perfect code — it’s understanding how APIs work.** You’re building the mental model you’ll use in every integration conversation later.

---

## Scripts

| Script   | Command        | Description                          |
|----------|----------------|-------------------------------------|
| `dev`    | `npm run dev`  | Run with hot reload (ts-node-dev)   |
| `build`  | `npm run build`| Compile TypeScript to `dist/`       |
| `start`  | `npm run start`| Run compiled JavaScript             |

---

## Project structure

```
src/
├── server.ts           # Entry point — Express app and middleware
├── routes/             # health, employees, notifications
├── middleware/         # logger, auth, errorHandler
├── services/           # employeeStore, webhookService
├── types/              # Shared TypeScript interfaces
└── data/               # Seed data (sample employees)

phases/                 # Phase 1–5 task descriptions and checkpoints
```

---

You’ve got everything you need to go from “what’s an API?” to “here’s how you’d integrate with us.” Take it one phase at a time, and have fun building.
