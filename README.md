# Udhaya Kumar SK — Portfolio (Next.js)

Next.js (App Router, TypeScript) port of the original CRA + FastAPI portfolio site.

## Getting started

```bash
npm install
cp .env.local.example .env.local   # then fill in MONGODB_URI
npm run dev
```

Open http://localhost:3000.

## Contact form / API

`POST /api/contact` and `GET /api/contact` (plus `/api/status`, `/api/health`) are Next.js route
handlers backed by MongoDB (`src/lib/mongodb.ts`). Set `MONGODB_URI` / `MONGODB_DB` in `.env.local`
(see `.env.local.example`) — without it the contact form will return a 500 with a clear error.
