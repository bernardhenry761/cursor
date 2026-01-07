# FocusVault (Freemium → Premium $5/mo)

FocusVault is a “daily check-in → clarity” app built to make Premium feel like a no-brainer.

- **Free**: limited history + basic insights
- **Premium ($5/mo)**: unlimited history, deeper analytics, export, and “Focus Lens” recommendations

## Features

### Freemium
- Daily check-ins (mood, energy, wins, friction)
- Streaks + weekly recap
- Basic insights (last 7 days)
- **Limit**: up to **20 entries**

### Premium ($5/month)
- Unlimited entries
- Advanced analytics (trend charts + tags/themes)
- Export (CSV)
- “Focus Lens” recommendations (priority suggestions based on your patterns)

## Tech
- Next.js App Router + Tailwind
- SQLite via Prisma
- Email/password auth (JWT in httpOnly cookie)
- Stripe-ready checkout endpoint (mock fallback)

## Setup

### 1) Install
```bash
npm install
```

### 2) Configure env
```bash
cp .env.example .env
```

### 3) Create DB
```bash
npm run db:migrate
```

### 4) Run
```bash
npm run dev
```

Visit:
- `/` landing
- `/pricing` pricing
- `/signup` create account
- `/app` dashboard

## Stripe (optional)
If you set Stripe env vars, `/api/checkout` creates a real checkout session for **$5/month**.
If not set, it returns a mock “upgraded” response so you can demo the premium flow locally.

### Optional “Supporter” tier (pay more)
If you want a higher-priced option for people who *want* to pay more, set `STRIPE_SUPPORTER_PRICE_ID`.

