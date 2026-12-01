# Jabour Phone - Tasks

Store: **Jabour Phone**
Goal: Jabour can log in and manage categories, products, photos, stock, orders, and site content without a developer.

Based on the current Electro-based project review.
Legend: **P0** = must have before launch, **P1** = should have, **P2** = later / optional.

---

## Project Snapshot (for any new AI agent)

- **Project:** Jabour Phone e-commerce store.
- **Owner:** Jabour. The user is helping him.
- **Goal:** Jabour can log in and manage categories, products, photos, stock, orders, and site content without a developer.
- **Stack:** React + Vite + TypeScript + Tailwind, Express + TypeScript + Prisma + PostgreSQL.
- **Current state:** public demo storefront only. No admin/login/CRUD/order management yet.
- **Full history:** read `WORK/progression.md` before starting.

## Session Workflow (IMPORTANT - READ FIRST)

This project is worked on one task per session. A session may use the same AI agent or a different one.
The WORK files must carry enough context for any agent to continue without guessing.

- Do **ONE task per session**, then stop. Do not start the next task in the same session.
- At the start of a session: read `WORK/progression.md` and this file, then state the current task before coding.
- Before coding: confirm the exact task with the user and do not implement anything else.
- When a task is finished:
  1. Mark it `[x]` in this file.
  2. Move it to `WORK/progression.md` with the date and files changed.
  3. Run the relevant checks (build/typecheck/tests) and record the result.
  4. Add a session note at the bottom of `progression.md`: what was done, what was tested, what is next.
  5. **Commit the finished task** with a clear message, including only that task's files. Never commit secrets.
  6. Tell the user exactly:
     **"Task finished. Please open a new session to do the next task."**
- Never continue to another task after finishing one, even if the next task looks small.
- Do not commit incomplete work or failing checks.
- If a task is blocked by missing business decisions or real data, stop and tell the user exactly what is needed. Never invent business data.

---

## What To Keep

- Express + TypeScript + Prisma + PostgreSQL backend.
- React + Vite + TypeScript + Tailwind frontend.
- Public storefront: Home, Shop, Product Detail, About.
- Cart drawer, search modal, checkout flow, newsletter form.
- Existing Prisma models as a starting point.
- Docker Compose PostgreSQL setup.

---

## What To Add (Summary)

1. Admin authentication (login, JWT/session, password hashing).
2. Admin dashboard with protected routes.
3. Category CRUD (create, edit, delete, activate, reorder, image).
4. Product CRUD (create, edit, delete/archive, publish, featured, images, specs).
5. Image upload (Cloudinary or local uploads with persistence).
6. Stock/inventory tracking.
7. Order management dashboard (list, filter, view, update status, cancel).
8. Server-side price recalculation and stock validation.
9. Shipping fee, delivery details, and payment method (Cash on Delivery first).
10. Dynamic categories and brands from the API instead of hardcoded lists.
11. Rebranding from Electro to Jabour Phone.
12. Contact page, WhatsApp order option, FAQ, shipping/returns/privacy/terms.
13. Input validation, security middleware, migrations, .gitignore, tests.
14. Production deployment and a simple handover guide for Jabour.
15. Moroccan Dirham (MAD) currency localization across storefront, admin, and backend.
16. Arabic & French bilingual language switcher with RTL/LTR layout support.

---

## What To Remove (Summary)

1. `rea_exported_scripts/` - unused captured Colorlib/Cloudflare/analytics scripts; incomplete REA capture; license/provenance risk.
2. `products_data.json` - legacy duplicate of the seed data; unused by the app.
3. All "Electro" branding: Navbar logo, Footer, page titles, README, health endpoint, newsletter success text, localStorage key, package names, tailwind palette key.
4. Fake brands and fake content: Kestrel, Nord, Meridian, Torus, "bench tested in Manchester", fake review counts, fake UK address.
5. Hardcoded category lists duplicated in Navbar, Footer, Home, and Shop.
6. Hardcoded Hero product (Kestrel 14) and hardcoded promo price.
7. External Unsplash image URLs once real product photos exist.
8. Unused imports and dead code (for example `ArrowLeft` in ProductDetail).
9. Destructive seed behavior (`deleteMany` of orders/order items on every seed).
10. The fake account icon that links to `/about` (replace with real login or remove).
11. Committed `.env` secrets (replace with `.env.example`).

> 2026-11-19 decision: demo brands and the demo catalog stay during development. Jabour will remove all demo products/categories and create the real ones from the admin panel after the project is finished, so no real catalog data is needed now.

---

## Phase 0 - Stabilize And Clean

- [x] Fix frontend build error: remove unused `ArrowLeft` import in `frontend/src/pages/ProductDetail.tsx:3`. **P0**
- [x] Fix backend type error: type the `p` parameter in `productController.ts:101`. **P0**
- [x] Make `npm run build` (frontend) and `npx tsc --noEmit` (backend) pass. **P0**
- [x] Add root `.gitignore`: `node_modules`, `dist`, `.env`, `uploads`, logs, `.DS_Store`. **P0**
- [x] Initialize git and make a clean first commit. **P0**
- [x] Add `backend/.env.example` and `frontend/.env.example`; remove real secrets from tracked files. **P0**
- [x] Rotate the PostgreSQL password and update `DATABASE_URL`. **P0**
- [x] Delete `rea_exported_scripts/` from the project (archive it outside the repo if needed). **P0**
- [x] Delete `products_data.json`. **P0**
- [x] Remove destructive `deleteMany` from seed; move demo data to a guarded demo seed. **P0**
- [x] Decide whether `Category.image` is used; use it or remove it. **P1**
- [x] Add a 404 route/page instead of a blank screen. **P1**

---

## Phase 1 - Rebrand To Jabour Phone

- [x] Replace "Electro" in Navbar, Footer, About, index.html title/favicon, announcements. **P0**
- [x] Replace "Electro" in README, health endpoint name, newsletter success message. **P0**
- [x] Rename `electro-cart` localStorage key and `electro` Tailwind palette key. **P1**
- [x] Rename package names from `electro-backend` / `electro-frontend` to `jabour-phone-*`. **P2**
- [x] Real brands deferred: keep demo brands until admin CRUD lets Jabour replace the catalog. Decision 2026-11-19. **P0**
- [x] Real catalog deferred: keep demo products/categories until admin CRUD lets Jabour replace them. Decision 2026-11-19. **P0**
- [x] Replace "bench tested / Manchester / two year warranty / 30 day returns" with Jabour's real promises. **P0**
- [x] Add real business info: phone, WhatsApp, email, city/address, opening hours. **P0**
- [x] Choose currency and update every price display (currently USD `$`). **P0**
- [x] Set real delivery fee and free-delivery threshold (or remove "free over $50"). **P0**
- [x] Replace hardcoded hero with an admin-selected featured product or a real Jabour promo. **P1**
- [x] Replace external template images with Jabour-owned photos and logo. **P0**
- [x] Verify the Colorlib Electro license/attribution before commercial launch. **P0**
- [x] Adjust colors/typography to the Jabour Phone brand. **P1**

---

## Phase 2 - Admin Foundation

- [x] Add `AdminUser` model: id, name, email (unique), passwordHash, role, createdAt, updatedAt. **P0**
- [x] Hash passwords with bcrypt/argon2. **P0**
- [x] Implement auth: `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`. **P0**
- [x] Use secure httpOnly cookies or short-lived JWT; add refresh or sensible expiry. **P0**
- [x] Add `requireAdmin` middleware and protect every write route. **P0**
- [x] Add first-admin creation command/seed (Jabour's email + strong password). Implemented as `npm run admin:create` (interactive prompts; env-var fallback). **P0**
- [x] Build `/admin/login` page and an admin layout with sidebar/header/logout. **P0**
- [x] Add protected admin routes and redirect unauthenticated users. **P0**
- [x] Add 401/403 handling in the frontend API layer. **P0**
- [x] Add "change password" for the admin. **P1**
- [x] Add zod validation for auth payloads. **P1**
- [x] Add rate limiting on login. **P1**

---

## Phase 3 - Category Management

- [x] Replace `Product.category` string with a `categoryId` relation to `Category`. **P0**
- [x] Extend `Category`: name, slug, description, image, sortOrder, isActive. **P0**
- [x] Auto-generate unique slugs and keep old slugs stable on rename. **P1**
- [x] Admin API: `GET/POST/PUT/DELETE /api/admin/categories` plus reorder. **P0**
- [x] Admin UI: category table, create/edit form, image upload, active toggle, delete. **P0**
- [x] Block deletion when products still belong to the category (or ask to reassign). **P0**
- [x] Public `GET /api/categories` returns only active categories, sorted. **P0**
- [x] Use API categories in Navbar, Footer, Home tabs, and Shop filters. **P0**
- [x] Remove all hardcoded category arrays from components. **P0**
- [x] Add category image usage on the home page (or remove the field). **P2**

---

## Phase 4 - Product Management

- [x] Extend `Product`: description, sku, stock, lowStockThreshold, isActive, categoryId, brand, isFeatured. **P0**
- [x] Decide phone variants model: color, storage, RAM, condition (new/used/refurbished). **P0**
- [x] Add phone-specific spec fields (screen, battery, camera, network, warranty). **P1**
- [x] Auto-generate unique slug/handle from title; do not break existing links on edit. **P0**
- [x] Admin API: full CRUD under `/api/admin/products` with pagination and search. **P0**
- [x] Admin UI: product table with search, category filter, active/featured status, stock, actions. **P0**
- [x] Admin UI: create/edit product form with validation and live preview. **P0**
- [x] Image upload endpoint (Cloudinary recommended, or local `/uploads` with persistent volume). **P0**
- [x] Admin UI: multi-image upload, reorder, set primary image, delete image. **P0**
- [x] Validate sale price: `compare` must be greater than `price` when set. **P1**
- [x] Duplicate product action. **P2**
- [x] Archive/delete rules: soft-delete products that appear in past orders. **P1**
- [x] Stock: quantity, low-stock warnings, block checkout at zero. **P0**
- [x] Public shop shows only active products, with pagination. **P0**
- [x] Public product detail uses real description and specs. **P1**
- [x] Admin bulk actions (activate/deactivate/delete). **P2**

---

## Phase 5 - Storefront Alignment

- [x] Remove hardcoded Hero product and use featured/admin content. **P0**
- [x] Fetch categories and brands from the API everywhere. **P0**
- [x] Fix "Featured Bench" sort so it actually sorts featured products first. **P1**
- [x] Wire `GET /api/categories` (currently unused) or remove the endpoint. **P0**
- [x] Replace fake rating/review counts with real reviews or hide them until implemented. **P0**
- [x] Add real reviews model and moderation (optional). **P2**
- [x] Add contact page with phone, WhatsApp, email, map, hours. **P0**
- [x] Add WhatsApp "Order" button on product pages. **P1**
- [x] Add FAQ, Shipping, Returns, Privacy, Terms pages. **P0**
- [x] Add order tracking page (order number + phone/email). **P1**
- [x] Add 404 page and error boundary. **P1**
- [x] Lock page scroll when cart/search/checkout modals are open. **P1**
- [x] Add Esc-to-close and focus handling in modals (Search says "Esc" but does not close on Esc). **P1**
- [x] Add accessible labels and keyboard navigation. **P1**
- [x] Add SEO meta tags, Open Graph, sitemap.xml, robots.txt. **P1**
- [x] Add responsive image optimization and lazy loading checks. **P2**

---

## Phase 6 - Orders And Checkout

- [x] Add `OrderStatus` enum: PENDING, CONFIRMED, PROCESSING, SHIPPED, DELIVERED, CANCELLED, RETURNED. **P0**
- [x] Fix status conflict: schema defaults to `PAID`, controller sets `COMPLETED`, UI says "Bench Testing". **P0**
- [x] Add order fields: phone, city, address, notes, paymentMethod, subtotal, shippingFee, tax, orderNumber. **P0**
- [x] Make phone number required (essential for delivery). **P0**
- [x] Recalculate item prices and totals on the server from the database; never trust client prices. **P0**
- [x] Validate stock and decrement inside a Prisma transaction. **P0**
- [x] Restore stock when an order is cancelled. **P1**
- [x] Admin orders API: list with pagination, filters, search, detail, update status, cancel. **P0**
- [x] Admin orders UI with status badges, detail modal/page, and action buttons. **P0**
- [x] Add order confirmation email to customer and notification to Jabour. **P1**
- [x] Add Cash on Delivery as the first payment method. **P0**
- [x] If online card payment is required, integrate a gateway and mark PAID only on verified webhook. **P2**
- [x] Implement shipping fee rules and free-shipping threshold. **P1**
- [x] Rate limit `POST /api/orders` and `POST /api/newsletter`. **P1**
- [x] Do not expose orders by raw UUID only; require orderNumber + email/phone. **P1**

---

## Phase 7 - Newsletter, Settings, And Admin Extras

- [x] Add `StoreSettings` model: store name, logo, phone, WhatsApp, email, address, currency, shipping fee, free-shipping threshold, social links. **P1**
- [x] Admin settings page to edit these values. **P1**
- [x] Frontend reads settings instead of hardcoded business text. **P1**
- [x] Admin newsletter list with search, delete, and CSV export. **P1**
- [x] Admin dashboard: orders today, revenue, pending orders, low stock, top products. **P1**
- [x] Recent orders and recent products on the dashboard. **P2**
- [x] Second admin account or role support. **P2**
- [x] Coupon/discount codes. **P2**
- [x] Supplier/purchase price and profit report. **P2**

---

## Phase 8 - Data Model And Backend Quality

- [x] Change money fields from `Float` to `Decimal` (price, compare, totals, fees). **P0**
- [x] Add Prisma migrations (`prisma migrate`) and commit the `migrations` folder. **P0**
- [x] Add indexes: product slug, sku, categoryId, isActive, order status, order createdAt. **P1**
- [x] Add unique constraints where needed (sku, orderNumber). **P1**
- [x] Add central error handler and 404 middleware with consistent JSON errors. **P0**
- [x] Add zod schemas for all request bodies/query params; remove `any` types. **P0**
- [x] Add Helmet, CORS allow-list, body size limits, and request logging. **P1**
- [x] Add pagination envelope: `{ data, page, pageSize, total, totalPages }`. **P1**
- [x] Add database health check and graceful shutdown. **P2**
- [x] Add backend tests: auth, products, categories, orders, stock transaction. **P1**
- [x] Add frontend tests: cart, checkout, admin forms (Vitest + Testing Library). **P1**
- [x] Add ESLint + Prettier to both apps. **P1**
- [x] Add CI (GitHub Actions): typecheck, lint, tests, build. **P2**
- [x] Add PostgreSQL backup/restore procedure. **P1**

---

## Phase 9 - Deployment And Handover

- [x] Document all environment variables in `.env.example`. **P0**
- [x] Add production build/start for backend and frontend. **P0**
- [x] Add Dockerfiles or a hosted deployment plan (Railway/Render/VPS/Vercel). **P1**
- [x] Serve frontend and API on the same domain or configure production proxy/CORS correctly. **P0**
- [x] Persist uploads (Cloudinary or mounted volume); never rely on ephemeral disk. **P0**
- [x] Run production migrations and create only the initial admin/categories; keep demo products out of production. **P0**
- [x] Enable HTTPS, strong secrets, and automated backups. **P0**
- [x] Add uptime/error monitoring. **P2**
- [x] Write a simple admin guide for Jabour: add category, add product with photos, update stock, manage orders, export subscribers. **P0**
- [x] Review the site with Jabour on mobile and desktop before launch. **P1**
- [x] Final security checklist: no secrets in git, protected admin routes, rate limits, validated inputs, restricted CORS. **P0**

---

## Phase 10 - Launch Readiness, Performance Optimization & Verification

- [x] Optimize frontend production bundle chunking with Vite `manualChunks` (split vendor, icons, and app chunks; dropped main chunk from >500kB to <310kB). **P1**
- [x] Full automated test suite verification (154/154 automated tests passing across 67 test suites, 0 failures). **P0**
- [x] Monorepo command orchestration verification (`npm run build`, `npm run start`, `npm test`, `npm run lint`). **P0**
- [x] Multi-layer security, `.gitignore`, and environment secrets audit. **P0**
- [x] Production documentation completeness verification (Admin Guide, Deployment, Monitoring, Security, Backup, Legal). **P0**
- [x] Synchronize work progression ledger and provide final handover readiness report. **P0**

---

## Phase 11 - Moroccan Dirham (MAD) Currency Localization

- [x] Update default store settings to Moroccan Dirham: currency code `MAD`, symbol `DH` (or `د.م.` in Arabic), country Morocco, and realistic MAD delivery thresholds. **P0**
- [x] Update frontend currency utility (`formatPrice`) and settings context to format prices cleanly in Moroccan Dirham (e.g. `1,299.00 DH` or `1 299 DH`). **P0**
- [x] Update backend `DEFAULT_SETTINGS` in `backend/src/controllers/settingsController.ts` and `demo-seed.ts` to use MAD defaults (currency `MAD`, symbol `DH`, shippingFee `35.0`, freeShippingThreshold `300.0`). **P0**
- [x] Audit and adapt all prices, demo seed product prices, shipping calculations, and coupon thresholds to realistic Moroccan Dirham values. **P0**
- [x] Verify consistent MAD formatting across all storefront views: Home, Shop, Product Detail, Cart Drawer, Checkout Modal, Order Confirmation, and Order Tracking. **P0**
- [x] Verify consistent MAD formatting across all admin views: Dashboard metrics (revenue), Products table, Orders table, and Store Settings editor. **P1**
- [x] Add automated test suite for MAD currency formatting, thresholds, and calculations. **P1**

---

## Phase 12 - Bilingual Localization (Arabic & French with RTL Support)

- [x] Set up frontend internationalization (i18n) system supporting Arabic (`ar`) and French (`fr`), with language persistence in localStorage. **P0**
- [x] Implement language switcher component in Navbar / Top Bar allowing seamless toggle between "العربية" and "Français". **P0**
- [x] Implement bidirectional layout support: dynamic `dir="rtl"` attribute on `<html>` / root, font selection (e.g. Cairo or Tajawal for Arabic), and RTL-adapted Tailwind styles (spacing, alignment, chevron icons). **P0**
- [x] Create translation dictionaries for Arabic (`ar`) and French (`fr`) covering all storefront UI:
  - Header, Navbar, Search Bar, Announcements, and Footer. **P0**
  - Product catalog, filters, sorting options, badge labels (Sale, Out of stock, New), and product detail specifications. **P0**
  - Cart drawer, empty states, and discount coupon messages. **P0**
  - Checkout form labels, payment method descriptions (Cash on Delivery / الدفع عند الاستلام), and WhatsApp order template. **P0**
  - Informational pages: About Us, Contact, FAQ, Shipping, Returns, Privacy, and Terms. **P1**
  - Order tracking page, order status badges, and error messages. **P1**
- [x] Fully wire and integrate `useLanguage` / translations across all storefront views and interactive components (`SearchModal`, `ProductCard`, `Shop`, `ProductDetail`, `CartDrawer`, `CheckoutModal`, `OrderTracking`, `Home`, and 7 informational pages). **P0**
- [x] Adapt currency display based on active language (e.g., `DH` in French, `د.م.` in Arabic). **P1**
- [x] Add automated tests for language switching, translation key completeness, RTL attribute toggling, and complete storefront translation wiring. **P1**
- [x] Wire the existing FR/AR translation dictionaries and `LanguageSwitcher` into every authenticated admin view (`AdminLayout`, `AdminLogin`, `RouteGuards`, `AdminOverview`, `AdminCategories`, `AdminProducts`, `AdminOrders`, `AdminCoupons`, `AdminNewsletter`, `AdminSettings`), with RTL-safe logical spacing/alignment utilities so the admin interface can be switched to Arabic after login. **P1**

---

## Minimum Launch Checklist (Recommended Order)

1. Phase 0: fix build errors, `.gitignore`, remove REA/legacy files.
2. Phase 1: rebrand and replace fake content with Jabour's real catalog and info.
3. Phase 2: admin login and protected admin shell.
4. Phase 3 + 4: category and product CRUD with image upload and stock.
5. Phase 6: server-side pricing, stock transaction, order management, COD.
6. Phase 5: dynamic categories, contact/WhatsApp, policy pages.
7. Phase 8: validation, security, migrations, tests.
8. Phase 9: deploy, backups, and handover to Jabour.
9. Phase 10: launch readiness, bundle optimization, and system verification.
10. Phase 11: Moroccan Dirham (MAD) currency localization.
11. Phase 12: Bilingual Arabic & French language switcher with RTL support.

Phases 0 through 12 are 100% complete and verified. Storefront, backend, and authenticated admin interface fully localized in Moroccan Dirham (MAD) with Arabic/French bilingual and bidirectional (RTL) support.
