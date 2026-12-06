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

## Lockfile verification
Recovered the exact npm-generated lockfile bytes from ordered base64 chunks 00000–00049 in CI run 47600123899, job 145926173352. Parsed as lockfile v3, 70 package records including root, with resolved URLs on registry.npmjs.org. Root dependency declarations match the package manifest. CI now uses npm ci; fresh verification required. The prior run passed 69 tests, typecheck and build. Screenshot capture was not complete at the time of this check. Third-party dependency license inventory and independent code provenance review remain outstanding.

Screenshot failure diagnosed in both runs: ubuntu-latest resolved to Ubuntu 26.04, unsupported by Playwright 1.56.1. Pin CI runner to Ubuntu 24.04 and require HTTP readiness before capture. Add dependency audit (high severity gate). Inventory records lockfile metadata only, not legal clearance or source provenance.

## Audit follow-up
Runs 47600323815 and 47600326544 passed install, 69 tests, typecheck and build, but npm audit failed on PostCSS <=8.5.22 (one high and one moderate vulnerability reported across PostCSS/Next). Rather than force a major Next upgrade, propose a compatible PostCSS 8.x override starting at 8.5.23; regenerate lockfile in CI and verify audit/build/tests. This is provisional until the new lockfile is committed and validated. Screenshot collection runs independently of audit failure after a successful build, without suppressing audit failure.

## Security override verification
Run 47600441735, job 145927171903: 69 tests passed, typecheck and build passed, npm audit reported 0 vulnerabilities, desktop/mobile setup screenshot commands completed. Recovered exact generated lockfile bytes from ordered log chunks. PostCSS: node_modules/postcss 8.5.34. Removed temporary regeneration step so CI now verifies committed lockfile via npm ci. No database connection or deployment. Screenshot visual inspection and final CI verification remain separate checks.
