# Ride-Hailing MVP (React+Vite + Express+Socket.IO)

## Stack
- Frontend: React + TypeScript + Vite
- Backend: Node.js Express + Socket.IO
- Database: In-memory mock (swap with PostgreSQL later)

## Run
Backend:
```bash
cd mvp/backend
npm install
npm run dev
```
Frontend:
```bash
cd mvp/frontend
npm install
npm run dev
```

## Implemented features
- Passenger UI: pickup/destination with mock KLADR-like Moscow region autocomplete, tariff selection, price estimate, order button, status tracker, live taxi meter.
- Driver UI: list orders, accept/reject, arrived, start trip, end trip.
- Realtime events via Socket.IO: `order_created`, `order_status_changed`, `trip_update`.
- Pricing tariffs:
  - Economy: S=80, rd=12, rt=11
  - Comfort: S=120, rd=17, rt=15
  - Business: S=200, rd=26, rt=23
- Formula: `P = S + D_real * rd + T_real * rt * Ktod`
- Ktod:
  - weekday day: 1.0
  - weekday night: 1.5
  - weekend day: 1.5
  - weekend night: 2.0
- Admin panel: change pricing, speed multiplier (1-5), and Ktod override.
