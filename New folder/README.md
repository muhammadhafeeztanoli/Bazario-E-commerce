# Bazario Full-Stack E-commerce

This project contains the complete connected system shown in the supplied designs:

- `client/` — responsive React + Vite customer store (`.js` files)
- `admin/` — responsive React + Vite management panel (`.js` files)
- `server/` — Node.js + Express REST API
- `supabase/` — complete database schema, security policies and demo seed data

The storefront includes Home, Shop, product details, cart, wishlist, customer account, order tracking, About, Contact, Deals and responsive mobile layouts. The admin panel includes Dashboard, Products, Add Product, Orders, Customers, Coupons, Reports, Settings and the remaining management menu sections.

## 1. Install

Install Node.js 20 or newer, open a terminal in this folder, then run:

```bash
npm install
```

## 2. Set up Supabase

1. Create a free project at Supabase.
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. Run `supabase/seed.sql`.
4. Open **Project Settings → API** and copy the Project URL and `service_role` key.
5. Copy `server/.env.example` to `server/.env` and add those two values.

The `service_role` key must stay only in the Node.js backend. Never place it in either React app.

To protect admin writes with login, create a user in **Authentication → Users**, insert that user into `public.admins` using the commented query at the end of `seed.sql`, set `REQUIRE_ADMIN_AUTH=true` in `server/.env`, and set `VITE_REQUIRE_ADMIN_AUTH=true` in `admin/.env`.

## 3. Configure the apps

Copy these example files:

```text
client/.env.example → client/.env
admin/.env.example  → admin/.env
server/.env.example → server/.env
```

For local development, the supplied URLs already match the default ports.

## 4. Run locally

Open three terminals in this folder:

```bash
npm run dev:server
npm run dev:client
npm run dev:admin
```

Open:

- Storefront: `http://localhost:5173`
- Admin panel: `http://localhost:5174`
- API health: `http://localhost:5000/api/health`

If Supabase is not configured, the API starts in safe demo mode so every screen can still be reviewed. Once the environment values are added, the same apps automatically use Supabase.

## 5. Production build

```bash
npm run build
```

The production files are created in `client/dist` and `admin/dist`.

## Deployment

- Deploy `client` and `admin` as two separate Vite sites on Netlify or Vercel.
- Deploy `server` on Railway, Render or DigitalOcean.
- Set `VITE_API_URL` in both frontend hosts to `https://YOUR-BACKEND/api`.
- Set `CLIENT_URL` and `ADMIN_URL` in the backend to the exact deployed frontend origins. Separate multiple allowed origins by deploying with the two provided variables.
- Add the Supabase URL and service-role key only to the backend host.

## Main API routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | API and database status |
| GET/POST | `/api/products` | List or create products |
| GET/PATCH/DELETE | `/api/products/:id` | Product detail and management |
| GET | `/api/categories` | Active categories |
| GET/POST | `/api/orders` | Order list and checkout |
| PATCH | `/api/orders/:id` | Update order status/tracking |
| GET | `/api/customers` | Customer analytics |
| GET/POST | `/api/coupons` | Coupon management |
| POST | `/api/messages` | Contact form messages |
| POST | `/api/subscribers` | Newsletter subscriptions |
| POST | `/api/auth/login` | Supabase admin login |

## Important production note

Set `REQUIRE_ADMIN_AUTH=true` before a public production launch. The default is `false` so the supplied project works immediately during local review.
