# Security policy | سياسة الأمان

This is pre-production software; no release is currently certified as secure. Report suspected vulnerabilities privately through GitHub private vulnerability reporting if enabled, or contact the repository maintainer privately through their GitHub profile. Do not publish secrets, exploit details or customer data in public issues. Include affected commit, impact, safe reproduction using synthetic data, and suggested mitigation if available. No guaranteed response time is promised.

Never commit service-role credentials or database passwords. Authorization must be enforced server-side and by PostgreSQL RLS/RPC privileges, not only by UI. Review tenant isolation, posting permissions, audit records, and concurrency in isolated tests before release. No production database changes are authorized by a PR.
