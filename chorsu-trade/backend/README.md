# Chorsu Trade — Backend

REST API for the Chorsu Trade B2B HoReCa marketplace prototype. Node.js + Express +
SQLite (via Node's built-in `node:sqlite` module — no separate database server and
no native compilation step to install).

**Requires Node.js 22.5 or newer** (`node:sqlite` isn't available in earlier
versions — check with `node -v`). The module is still marked experimental by
Node.js itself, which is fine for this prototype but worth knowing before relying
on it in production; swap in `better-sqlite3` or `pg` behind the same `src/db.js`
interface if you need something more battle-tested.

## Quick start

```bash
npm install
cp .env.example .env
npm start          # or: npm run dev  (auto-restart with nodemon)
```

The server listens on `http://localhost:4000` by default. On first run it creates
`chorsu.db` and seeds it with the same demo data as the frontend prototype: 7
categories, 8 suppliers, 21 products, and one demo vendor login:

```
email:    vendor@chorsutrade.uz
password: demo1234
```

That account owns supplier **s1 — Chorsu Fresh Co**, matching the demo vendor used
in the React frontend, so orders placed against Chorsu Fresh Co's products show up
in that account's dashboard right away.

To start over with a clean database, stop the server and delete `chorsu.db` (and
the `chorsu.db-wal` / `chorsu.db-shm` files next to it).

## Environment variables (`.env`)

| Variable      | Default                      | Notes                                   |
|---------------|-------------------------------|------------------------------------------|
| `PORT`        | `4000`                        | HTTP port                                |
| `JWT_SECRET`  | random on every start         | **Set this before deploying**, otherwise a restart logs everyone out. The sample value from `.env.example` counts as not set. |
| `DB_PATH`     | `./chorsu.db`                 | SQLite file location                     |

## Data model

- **companies** — supplier profiles (name, city, verified, rating, description)
- **users** — buyers and vendors; a vendor user is linked to one `company`
- **categories** — the 7 warehouse zones (produce, meat, dairy, beverages, equipment, disposables, cleaning)
- **products** — owned by a company, priced with a minimum order quantity (MOQ)
- **orders** / **order_items** — a placed order and its line items (prices are
  snapshotted at order time, so later price changes don't rewrite history)

## Authentication

JWT bearer tokens. Register as either role:

```bash
# Buyer
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"you@restaurant.uz","password":"secret123","name":"Aziz Karimov","role":"buyer"}'

# Vendor (also creates a new supplier company)
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"you@supplier.uz","password":"secret123","name":"Your Company","role":"vendor","companyName":"Your Company LLC","city":"tashkent"}'
```

Then log in and use the returned `token` as `Authorization: Bearer <token>` on
protected routes.

Order placement (`POST /api/orders`) works for **guests too** — no account
required, matching the frontend prototype's checkout flow. If a buyer is logged
in, the order is linked to their account and shows up under `/api/orders/mine`.

## API reference

| Method | Path                          | Auth          | Description                                          |
|--------|-------------------------------|---------------|-------------------------------------------------------|
| GET    | `/api/health`                 | —             | Health check                                          |
| POST   | `/api/auth/register`          | —             | Create a buyer or vendor account                     |
| POST   | `/api/auth/login`             | —             | Log in, get a JWT                                     |
| GET    | `/api/auth/me`                | any           | Current user profile                                  |
| GET    | `/api/categories`              | —             | List the 7 categories                                 |
| GET    | `/api/suppliers`              | —             | List suppliers                                         |
| GET    | `/api/suppliers/:id`          | —             | Supplier profile                                       |
| GET    | `/api/products?category=&city=&q=` | —        | Public catalog (hidden products excluded)             |
| GET    | `/api/products/:id`           | —             | Product detail                                          |
| GET    | `/api/products/mine`          | vendor        | Your own products, including hidden ones               |
| POST   | `/api/products`               | vendor        | Add a new SKU                                           |
| PATCH  | `/api/products/:id`           | vendor, owner | Edit price / MOQ / hide / rename / recategorize        |
| DELETE | `/api/products/:id`           | vendor, owner | Remove a listing                                        |
| POST   | `/api/orders`                 | optional      | Place an order (server re-validates prices & MOQ)      |
| GET    | `/api/orders/:id`              | buyer who placed it, or vendor in it | Fetch one order; a vendor sees only their own line items |
| GET    | `/api/orders/mine`            | buyer         | Your order history                                      |
| GET    | `/api/orders/vendor/mine`     | vendor        | Orders containing your products, with your line items  |
| PATCH  | `/api/orders/:id/status`      | vendor        | Advance New → Confirmed → Shipped → Delivered (one step at a time) |
| GET    | `/api/payments/methods`       | —             | List supported payment methods                          |
| POST   | `/api/payments/{payme,click,uzcard}/webhook` | — | Disabled, returns 501 — see note below          |

All prices are computed **server-side** from the database, never trusted from the
client — the same for minimum-order-quantity checks. A cart line that comes in
below a product's MOQ is rejected with a 400.

## Payment integration status

`/api/payments/*` currently returns a **static method list** (Invoice / bank
transfer, Payme, Click, Uzcard·Humo) and **stub webhook routes**. None of the three
Uzbek providers are wired to a real merchant account:

- **Payme** — JSON-RPC over HTTPS with a Base64 Basic-Auth header; needs a merchant
  ID and key from Payme Business.
- **Click** — REST callbacks signed with an MD5 hash of specific fields; needs a
  merchant ID, service ID and secret key from Click Merchant Cabinet.
- **Uzcard / Humo** — normally integrated through a licensed local processing
  partner (e.g. a bank's acquiring service) rather than directly.

Each requires its own signed merchant agreement in Uzbekistan, so the actual
webhooks are disabled: they return `501` and never change an order. Implement signature
verification in `src/routes/payments.js` once you have credentials from each provider.

## Connecting the React frontend

The frontend prototype (`horeca-marketplace.jsx`) currently keeps everything in
browser storage. To wire it to this backend:

1. Deploy this API somewhere reachable over HTTPS (Render, Railway, Fly.io, a small
   VPS — anywhere that runs Node). `claude.ai` artifacts run client-side in your
   browser and can't reach `localhost`, so a local `npm start` alone won't be
   visible to the deployed frontend.
2. Replace the `window.storage` calls in the frontend with `fetch()` calls to this
   API's endpoints (same shapes: `product.cat`/`product.sup`/`product.name.ru` etc.
   were deliberately kept identical to the frontend's data model to make this a
   close to line-for-line swap).
3. Store the JWT (e.g. in React state or a cookie) after login/register and send it
   as `Authorization: Bearer <token>` on vendor and buyer-authenticated requests.

## Production notes

This is set up for local development and demos. Before going live:

- Set a strong, random `JWT_SECRET`.
- Put the API behind HTTPS (a reverse proxy like Caddy/Nginx, or your host's
  built-in TLS).
- Restrict CORS (`app.use(cors())` in `src/server.js`) to your actual frontend
  origin instead of allowing all origins.
- Consider moving from SQLite to PostgreSQL if you expect concurrent write load
  beyond a single small server — the SQL in `src/db.js` is close to standard and a
  reasonable starting point for a migration.
- Add rate limiting on `/api/auth/*` to slow down credential stuffing.
