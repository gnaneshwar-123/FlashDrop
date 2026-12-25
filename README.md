# FlashDrop (from scratch, started 2026-12-23)

Real Asian recipe + ingredient-kit commerce. Next.js + Supabase + Prisma.
Design: dark theme, orange CTA, rounded cards (unified from Sahi's reference images).

## Run locally
1. `cp .env.example .env` and fill YOUR Supabase values (never commit .env).
2. `npm install`
3. `npm run db:migrate` (creates tables in your Supabase PostgreSQL)
4. `npm run dev` -> http://localhost:3001
5. Phase 1 test: open http://localhost:3001/api/health -> must return {"ok":true}. No demo fallback.

## Status
Phase 1 scaffold: app shell (home/feed/cart/admin), Prisma schema for all core models,
health check with real SELECT 1. Blocked on: Sahi's Supabase project + keys.
Next phases follow ../FLASHDROP-EXECUTION-PLAN.md in order, acceptance-gated.
