# Chorsu Trade

A B2B marketplace prototype for the HoReCa sector (hotels, restaurants, cafes) in Uzbekistan. Restaurants and cafes can browse wholesale suppliers, compare prices and minimum order quantities, and place orders online instead of by phone or in messenger chats.

**Status:** prototype, not launched yet.

## What's inside

| Folder | Stack | What it does |
|---|---|---|
| [`backend/`](chorsu-trade/backend) | Node.js, Express, SQLite (`node:sqlite`), JWT, Zod | REST API: buyers and vendors, suppliers, 7 product categories, products with MOQ, orders with prices saved at the moment of purchase |
| [`frontend/`](chorsu-trade/frontend) | React, Vite | Marketplace UI: catalogue, cart, guest checkout, vendor dashboard |

## Run it locally

Requires Node.js 22.5 or newer.

```bash
cd chorsu-trade

# 1. Backend (http://localhost:4000)
cd backend
npm install
cp .env.example .env
npm start

# 2. Frontend (http://localhost:5173), in a second terminal
cd ../frontend
npm install
npm run dev
```

Demo vendor login (created on first backend start): `vendor@chorsutrade.uz` / `demo1234`.

More details are in [`backend/README.md`](chorsu-trade/backend/README.md) and [`frontend/README.md`](chorsu-trade/frontend/README.md).

## Planned next

- Click payment integration (signature check is still a TODO in `chorsu-trade/backend/src/routes/payments.js`)
- Deployment and a pilot with real suppliers in Tashkent

## Author

Saidakramxon Saidahmadov, Tashkent, Uzbekistan. Built with the help of an AI coding assistant (Claude).
