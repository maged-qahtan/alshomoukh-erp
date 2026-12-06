# Open-source readiness review — 2026-12-06

Baseline: a1b6810f958e5ed8b111d0f81348fb61a2fbc41e. Scope: repository tree, README, package scripts, CI, journal validator and tests, authentication middleware/server helper, database setup and completion roadmap. Not a comprehensive security audit.

Findings:
- Calendar validation previously checked only shape; impossible dates were accepted. Added UTC round-trip validation and regression coverage.
- Per-line safe integers did not guarantee safe aggregate totals. Added aggregate rejection and regression coverage.
- Missing lockfile means dependency resolution is not reproducible; do not fabricate one. Generate and review with npm in a controlled environment.
- Database migration prefixes repeat and database README covers only initial migrations. Clean-install and RLS integration testing remain blockers. No migration modified or executed.
- No independently verified external adoption, regulatory certification, production readiness, or screenshot evidence. Do not claim these in applications.
- MIT applies to code the owner has rights to license; third-party notices and provenance need separate review.

CI is configured to run unit/source tests, typecheck and build without Supabase credentials. Actual outcomes must be checked in Actions; a workflow definition is not a passing result.

## Follow-up
Baseline improvement commit 78ff57c passed 66/66 tests, typecheck and production build on CI run 47599914437; PR run 47599947203 also succeeded. Follow-up changes neutralize spreadsheet formula injection in CSV text, handle empty company results and address CSS/module/action warnings. Added regression tests. CI captures generated lockfile for review and real screenshots of the **unconfigured setup screen only**, not authenticated ERP screens. No database credentials or connection.
