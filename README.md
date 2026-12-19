# B Mart — Grocery & Daily Essentials

Premium responsive Next.js storefront with product categories, search, cart, WhatsApp ordering, Razorpay checkout integration, and a downloadable live QR code page.

## Before launch
- Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in Vercel to the store WhatsApp number in international digits only (India example: 919876543210).
- Add `NEXT_PUBLIC_RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in Vercel. Use Razorpay Test Mode first.
- Replace sample products and prices in `app/page.tsx` with actual stock and prices.

## Run locally
Node.js 18.17+: `npm install` then `npm run dev`. Open http://localhost:3000.

## Deploy
Import this GitHub repository at https://vercel.com/new. Add environment variables and deploy. The live QR generator is at `/qr`.

## Payment note
The app creates Razorpay orders server-side and verifies the payment signature. Add database/webhook order reconciliation before production. Confirm inventory, delivery area, delivery fees, and support details before accepting live orders.
