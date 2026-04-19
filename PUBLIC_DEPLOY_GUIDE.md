# SafePay Gram - Public Deployment Guide

This project is now full-stack:

- Frontend: static HTML/CSS/JS
- Backend API: Node.js + Express (analysis, incident logging, analytics)

Use a Node-capable host so API endpoints work for public users.

## Local Run

1. Install Node.js 18+.
2. In project folder run:
   - npm install
   - npm start
3. Open http://localhost:3000

## Security Configuration (Required Before Public Launch)

Set these environment variables in your hosting platform:

- JWT_SECRET: Long random secret string
- ADMIN_USER: Admin username
- ADMIN_PASSWORD_HASH: bcrypt hash for admin password
- SMS_MODE: Use `live` for real SMS delivery or `mock` for local simulation
- SMS_PROVIDER_URL: Provider webhook/API URL for sending SMS (required for live mode)
- SMS_PROVIDER_TOKEN: Bearer token for SMS provider (if required)
- SMS_SENDER_ID: Sender label used by your provider (example: SafePay)

Important:

- Do not rely on default admin password in production.
- Generate bcrypt hash with a secure password and use only ADMIN_PASSWORD_HASH.
- Keep data directory private; do not expose incident logs directly.
- Admin login now has lockout after repeated failed attempts and audit logging.

Example hash generation command:

node -e "const b=require('bcryptjs'); b.hash('StrongPasswordHere', 12).then(console.log)"

## Option 1: Render (Recommended)

1. Push project to GitHub.
2. Create a new Web Service on Render.
3. Build command: npm install
4. Start command: npm start
5. Render will deploy and give a public HTTPS URL.

## Option 2: Railway

1. Push project to GitHub.
2. Create a new Railway project from repository.
3. Railway auto-detects Node and runs npm start.
4. Use generated domain or attach custom domain.

## Option 3: Vercel

1. Push repository to GitHub.
2. Import in Vercel.
3. Ensure Node server deployment mode (not static export).
4. Deploy.

## Public Readiness Checklist

- Verify 1930 call button works on mobile.
- Verify SMS fallback alert works on low bandwidth/2G scenarios.
- Verify cybercrime.gov.in opens correctly.
- Test language switch: English, Hindi, Marathi, Kannada.
- Test scam scanner API, complaint draft API, copy button.
- Test live analytics refresh and location-wise incident tracking.
- Test voice alert playback in all supported languages.
- Test admin dashboard login at /admin and verify token expiry behavior.
- Confirm rate limits are active for auth and public APIs.
- Check page on low-end Android devices and 3G/4G networks.
- Print handout and confirm formatting.

## Important Notes

- This website provides awareness and guidance, not legal or financial advice.
- For active fraud incidents, users should immediately call 1930 and contact their bank.

## Admin Operations Added

- Protected admin dashboard route: /admin
- Model evaluation endpoint: /api/admin/model/metrics
- Labeled training upload endpoint: /api/admin/model/training-data
- Model retrain endpoint: /api/admin/model/retrain
- Auth audit logs endpoint: /api/admin/auth/audit

Use these only behind secure admin credentials and HTTPS.
