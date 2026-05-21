# TAXIMETER PRO

Transparent cooperative taxi marketplace MVP for fair passenger pricing and driver-first economics.

## Run locally

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run dev
```

Open:
- Driver cockpit: http://localhost:3000/driver
- Passenger app: http://localhost:3000/passenger
- Admin dispatch: http://localhost:3000/admin

## Docker

```bash
docker compose up --build
```

## Architecture

- Next.js 15 App Router with React Server Components for dashboards.
- TailwindCSS, Framer Motion-inspired live map layer, shadcn-style primitives.
- Prisma schema for users, drivers, passengers, rides, subscriptions and transparent ride state.
- H3 resolution 8 balancing using `latLngToCell()` and `gridDisk()` ring-1 supply.
- Redis mock supports hashes, sorted sets, TTL and inspectable logs.
- Mock payment gateway abstracts authorization and capture.

## Pricing model

`P = S + (D_real * rd + T_real * rt * Ktod) * K_balance`

The fare engine hard caps final ride fare at `estimate * 1.2` when the actual route exceeds the original estimate by more than 20%.
