# Alshomoukh ERP | نظام الشموخ

Arabic-first, bilingual accounting and ERP software under active development for small businesses. The initial scope is a single company using accrual accounting, double-entry bookkeeping and Saudi riyals (SAR).

## Why this project?
Arabic-speaking small businesses need accessible, auditable accounting workflows and developer-friendly software. This project aims to provide a reusable foundation for that need. Adoption, download numbers and external dependencies have not been independently established. It is not a certified or production-ready ERP.

## Repository contents
- Next.js 15 / React 19 / TypeScript application
- PostgreSQL migrations and Supabase authentication integration
- Journal validation in integer minor units, chart of accounts, and source-level regression tests
- SQL and UI work for sales, purchases, returns, inventory, cash/bank transfers, assets and financial reporting; integration and regulatory validation remain outstanding.

## Development (no database needed for checks)
Use Node.js 22 and npm. From the repository root:
```sh
npm ci
npm test
npm run typecheck
npm run build
```
No production credentials are needed for these checks. The test suite includes source-level assertions; it does not establish live PostgreSQL correctness or tenant isolation. The committed npm lockfile enables reproducible dependency installation with npm ci. For connected development, use an isolated instance only after reviewing [database documentation](database/README.md) and [setup notes](docs/SUPABASE_SETUP.md).

## Contribute
See [Contributing](CONTRIBUTING.md), [Security](SECURITY.md), [Architecture](ARCHITECTURE.md), [Roadmap](ROADMAP.md), and [accounting rules](docs/ACCOUNTING_RULES.md). Proposed MIT license applies only to original code the licensor has rights to; third-party components retain their own licenses.

---

# نظام الشموخ ERP

نظام محاسبي احترافي باللغة العربية والإنجليزية، مخصص لشركة واحدة في الإصدار الأول، ومبني على أساس الاستحقاق والقيد المزدوج، مع الريال السعودي (SAR) عملةً أساسية.

## أهداف المشروع
- دفتر يومية مع التحقق من توازن القيود قبل الترحيل.
- دليل حسابات هرمي، دفتر أستاذ عام، وميزان مراجعة.
- القوائم المالية: الدخل، المركز المالي، والتدفقات النقدية.
- العملاء والموردون والصندوق والبنوك والمبيعات والمشتريات والمخزون.
- صلاحيات المستخدمين وسجل التدقيق وإقفال الفترات.
- دعم العربية RTL والإنجليزية LTR وتصميم متجاوب.

## الإعدادات المعتمدة
- نطاق الإصدار الأول: شركة واحدة.
- الأساس المحاسبي: الاستحقاق.
- العملة الأساسية: SAR.
- منهج التسجيل: القيد المزدوج.
- التقنية المستهدفة: Next.js وTypeScript وPostgreSQL.

## قواعد محاسبية أساسية
- كل مستند مالي مرحّل ينشئ قيداً محاسبياً متوازناً.
- مجموع المدين يساوي مجموع الدائن.
- التقارير تعتمد على القيود المرحلة فقط.
- لا تعدّل القيود المرحلة مباشرة؛ استخدم قيد عكس أو تسوية وفق الصلاحيات.

## خارطة الطريق
1. تأسيس المشروع والمستخدمين والصلاحيات.
2. دليل الحسابات والفترات المالية.
3. دفتر اليومية والترحيل والعكس والمرفقات.
4. الأستاذ العام وميزان المراجعة والقوائم المالية.
5. العملاء والموردون والصندوق والبنوك.
6. المبيعات والمشتريات والمخزون والأصول.
7. ضريبة القيمة المضافة والفوترة الإلكترونية السعودية ومتطلبات ZATCA.
8. الاختبارات والأمان والنسخ الاحتياطي والنشر.

> هذا المستودع نقطة انطلاق للمشروع، وليس نظاماً معتمداً أو جاهزاً للإنتاج قبل استكمال التطوير والاختبارات والتحقق من المتطلبات النظامية.

