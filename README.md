# Steakz MIS — Front-end

React web portal for the **Steakz** Management Information System. Built with
**React 19 + Vite + TypeScript + Tailwind CSS**. It talks to the Steakz backend API.

> Back-end repo: see the companion **steakz-mis-backend** repository (must be running on
> `http://localhost:3000`).

## Run it
Requires **Node.js 24+** and the backend API running.

```bash
npm install
npm run dev          # http://localhost:5173
```
The dev server proxies `/api` → `http://localhost:3000`.

## Build
```bash
npm run build        # type-checks and builds to dist/
```

## Logging in
Open http://localhost:5173. Demo accounts (tap-to-fill buttons on the login page):
- **Admin:** `admin@steakz.co.uk` / `Admin@12345`
- **Staff** (manager / chef / cashier / waiter / driver, per branch): password `Steakz@123`
- **Customer:** `alice@example.com` / `Customer@123`

## What's inside
A public landing site, authentication, and a role-aware portal: admin dashboard + user access
panel, HQ analytics, branch manager screens (orders, menu, staff), the operational screens
(kitchen, till, deliveries, floor) and customer ordering.
