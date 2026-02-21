# Tiny Paid App Starter

Small Vite starter to practice shipping a paid app workflow before building your larger product.

## What this includes

- Local username/password auth (stored in localStorage for learning)
- Free/Pro plan gating pattern
- Master test user override (`monkeybutt` is always Pro)
- One Free feature (notes)
- One Pro feature (export simulation)
- Environment placeholders for future Supabase + Stripe integration

## Quick start

1. Install dependencies:
   - `npm install`
2. Start dev server:
   - `npm run dev`
3. Open the local URL shown in terminal.

## Testing plans

- Sign in as `monkeybutt` to always get Pro.
- Sign in as any other user and use **Pro Mode (local testing)** toggle.

## Environment setup (next step)

1. Copy `.env.example` to `.env`
2. Fill values:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_STRIPE_PUBLISHABLE_KEY`

## Build

- `npm run build`
- `npm run preview`

## Notes

- This is intentionally local-only for learning.
- For production monetization, move auth/billing/entitlements to a backend + secure webhooks.
