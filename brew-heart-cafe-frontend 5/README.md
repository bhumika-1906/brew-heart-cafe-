# Brew-heart Cafe — Frontend Starter

A responsive Next.js 15 café storefront built with React, TypeScript, Tailwind CSS and Framer Motion.

## Run locally
1. Install Node.js 20+.
2. Extract this folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Included
- Editorial café homepage with story, signature experiences, featured items, testimonials and gallery
- Menu page with all 10 requested products, category filters, search and sorting
- Functional cart state with localStorage persistence, quantity controls and subtotal
- Checkout form with pickup/delivery selection and a demo order confirmation
- Responsive navigation, reusable product cards, metadata and image optimization config

## Important production notes
This is the **frontend phase**. Checkout currently creates a client-side demo confirmation only. It does not charge a payment method, save orders to Supabase, or send WhatsApp messages. Those require server-side routes, database schema, credentials, business verification and deployment configuration. Never put service-role or WhatsApp access tokens in client-side code.

Replace the sample contact details, address, social links and stock photography before launch. Product images are loaded from Unsplash; replace them with licensed brand photography for production.
