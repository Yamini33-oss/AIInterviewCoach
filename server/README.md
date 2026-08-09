# InterVue AI — API Server

Express + TypeScript backend for InterVue AI.

> **Note:** Interview logic, authentication, and database integration are intentionally not implemented yet. This is the foundational folder structure only.

## Structure

```
server/
  src/
    index.ts                    # App entrypoint + Express config
    types/
      index.ts                  # Shared domain types
    routes/
      interview.routes.ts       # Interview session endpoints
      feedback.routes.ts        # Feedback report endpoints
    middleware/
      error.middleware.ts       # Centralized error handler
      notFound.middleware.ts    # 404 handler
  package.json
  tsconfig.json
```

## Scripts

- `npm run dev` — start with hot reload (tsx watch)
- `npm run build` — compile to `dist/`
- `npm start` — run compiled output

## Endpoints (stubs)

| Method | Path                          | Description                     |
|--------|-------------------------------|---------------------------------|
| GET    | `/health`                     | Health check                    |
| GET    | `/api/interviews/:id`         | Retrieve an interview session   |
| POST   | `/api/interviews`             | Start a new interview session    |
| GET    | `/api/feedback/:interviewId`   | Retrieve feedback for a session  |
