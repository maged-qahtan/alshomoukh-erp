# Architecture

- src/app: Next.js presentation and operational screens.
- src/lib/accounting: chart, types and pure journal validation. Amounts use integer minor units.
- src/lib/supabase and src/middleware.ts: client/session integration. Middleware refreshes authentication; authentication is not a substitute for authorization.
- database/migrations: historical PostgreSQL schema, reporting, RLS and posting RPC changes. Duplicate migration number prefixes must be reconciled before a clean install.
- tests/accounting: Node unit and source-level regression tests.

Trust boundary: browser input is untrusted; database policies and transactional posting functions must enforce access and accounting invariants. Reports must derive from posted entries, with reversals preserving history. See docs/ACCOUNTING_RULES.md. Actual live schema and cross-company isolation have not been verified in this review.
