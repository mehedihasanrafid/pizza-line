# Pizza Line — engineering and client handoff

## Source and scope
The supplied Pizza Line logo, photographs, printed menu cover and pages 1–9, and user-provided business listing form the basis of this client demo. Facebook page access failed in the earlier turn. Data is not independently verified or live. Menu names have minor spelling/capitalization normalization; prices are transcribed from the supplied images. An item with an unlisted pizza size has no invented price. A few printed dish names have been clarified for navigation; cross-check the original menu before launch. Category imagery is labeled when it does not correspond to a specific item. The original printed pages are browsable. Confirm client rights for all supplied imagery before commercial publishing.

## Brand and visual direction
Black/charcoal #151412, amber #FFB51D, warm ivory #F9F6EE, muted red #A92B24. Strong display sans serif, high contrast campaign typography, rectangular buttons and authentic venue photographs. Responsive navigation, menu category list and compact two-column mobile catalog.

## Business information
Pizza Line — Love at first slice. Anis Plaza (2nd floor), Bagmara Bazar, Nawabganj, Dhaka-1320; listing R820, Dhaka. Main telephone 01720-285090; secondary 01901-516432 (printed menu). Listing reports cash only and all-you-can-eat, 130 Google reviews, Facebook 5/5 (52 votes), ৳200–400 per person, and opening/closing times 9:30 AM and 8 PM. Confirm weekly hours, service options, all-you-can-eat conditions and review data with owner; no Google star rating was provided. Price per person is a reported estimate, not a bound on every dish. The Facebook link and directions search link are provided. No invented promotion or live payment method.

## Demonstrated workflows
Home → searchable category menu → choose listed size or portion → quantity and special instructions → shopping bag → pickup/dine-in request → cash-only mock checkout → local order tracking. Admin demo updates order state. Reservation form creates a local unconfirmed request. Original menu viewer shows supplied cover and nine menu pages. Contact links open the telephone dialer, Facebook or a Maps search. No data is sent to the restaurant; state resets on refresh. Delivery coverage and charges are not verified, so no delivery checkout is offered.

## Recommended production architecture
Split App into public pages, catalog, cart, checkout, tracking, reservations and admin features; migrate design tokens to CSS variables/Tailwind if desired. Use a React frontend and Express/NestJS API with PostgreSQL or MySQL, object storage/CDN, a validated API contract and admin authentication with RBAC. Replace session-only data with server-authoritative state. Establish menu review and availability editing. Use integer BDT amounts (or minor units where needed), server-calculated totals, unique order references and idempotent checkout.

Entities: Restaurant, Branch, BusinessHour, MenuCategory, MenuItem, MenuVariant, MenuMedia, ModifierGroup, ModifierOption, Customer, Order, OrderLine, OrderStatusEvent, Reservation, Table, Payment, DeliveryZone, Promotion, Staff, Role and AuditLog. Avoid making dietary/allergen guarantees without owner verification.

Suggested endpoints: GET /menu, GET /menu/items/:id, GET /business, POST /orders, GET /orders/:id (authenticated or secure token), POST /reservation-requests, GET/PATCH /admin/orders/:id, CRUD /admin/menu, GET/PATCH /admin/reservations/:id. Add input validation, authorization and rate limits. Ask owner about actual pickup/delivery policies, payment gateway, table capacity, hours, taxes, refund and cancellation rules; add only approved integrations. Never collect PIN or OTP. Add WhatsApp/Messenger links only after account verification. Create QR menu using deployed canonical HTTPS URL.

## Verification
Standalone Chromium smoke tests: desktop and mobile overflow, search, 12-inch Naga Chicken price and quantity, shopping bag, checkout, tracking, admin status update, printed menu navigation, reservation submission, no browser runtime errors. Modern Vite build, full accessibility, data persistence, live payments and communications remain untested/unimplemented. Frontend uses custom CSS rather than Tailwind, Shadcn/UI, Lucide or Framer Motion. Review every menu row with the owner before use.

## Codex/Gemini continuation prompt
Inspect the existing Pizza Line React TypeScript project and the supplied menu reference images. Preserve the actual branding and prices, and never introduce unconfirmed claims. First run install/build/typecheck and smoke tests. Extract feature components and improve keyboard focus, dialog accessibility, error handling, mobile menu discovery and image performance. Keep demo mode separate from production. Build server-authoritative catalog and order workflows, secure admin access, and owner-approved integrations. Produce migration, API, deployment and acceptance-test documentation. Do not send actual orders until owner approval and production configuration are complete.
