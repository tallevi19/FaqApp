# Product FAQ Pro (Shopify Public App)

Embedded Shopify app (Remix + Polaris) with a Theme App Extension block for product FAQs.

## Features
- Reusable FAQ library
- Assign FAQs to products or all products
- Server-side plan enforcement (Free 20, Basic 50, Pro unlimited)
- Billing layer abstraction for recurring plans
- Storefront app block with accordion behavior
- Theme + global customization controls
- Onboarding flow and compliance webhook endpoints

## Stack
- Remix + TypeScript
- Polaris
- Shopify App Remix SDK
- Prisma ORM
- SQLite for local dev (Postgres-friendly schema)

## Environment variables
Copy `.env.example` to `.env` and fill values.

## Local setup
1. Install deps:
   ```bash
   npm install
   ```
2. Generate Prisma client and migrate:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   npm run prisma:seed
   ```
3. Start dev server:
   ```bash
   npm run dev
   ```

## Plans
- Free: Branding required, max 20 products with FAQ enabled
- Basic: `$BASIC_PLAN_PRICE` USD/month, max 50 products, no branding
- Pro: `$PRO_PLAN_PRICE` USD/month (default 11.99), unlimited products, preferred support, no branding

`PRO_PLAN_PRICE` is centralized and easy to change in env and `app/constants/plans.ts`.

## Theme extension
`extensions/product-faq-pro` contains the product app block and assets. Add to a product template in theme editor.

## Webhooks
- app/uninstalled
- customers/data_request
- customers/redact
- shop/redact

## Production notes
- Replace mocked billing plan-switch action with Shopify recurring billing confirmation flow.
- Add signature verification for app proxy endpoint and stricter storefront request auth.
- Replace basic HTML sanitizer with a stricter allowlist sanitizer as needed.
