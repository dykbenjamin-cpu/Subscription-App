# Tiny Paid App Starter (Manual Upload Friendly)

This project is now plain static files so you can upload directly in GitHub web UI.

## Required files only

- `index.html`
- `style.css`
- `app.js`

If you upload only these three files to the root of your GitHub repo, the app will run on GitHub Pages.

## What this includes

- Local username/password auth (localStorage)
- Free/Pro plan gating pattern
- Master test user override (`monkeybutt` is always Pro)
- One free feature (notes)
- One Pro-locked feature (export simulation)

## Test quickly

1. Open `index.html` in your browser.
2. Create an account and test Free mode.
3. Sign in as `monkeybutt` to test always-Pro mode.

## GitHub Pages

1. Upload `index.html`, `style.css`, and `app.js`.
2. In GitHub repo: **Settings → Pages**.
3. Set source to your branch root (`/`).
4. Save and open the published URL.
