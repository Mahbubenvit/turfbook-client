# TurfBook (client)

Next.js frontend for **TurfBook**, a turf booking app where players book hourly slots on football, cricket, basketball, tennis and badminton turfs, pay online, and turf owners approve the bookings.

- **Server repo:** `https://github.com/Mahbubenvit/turfbook-server`
- **Live client:** `https://turfbook-mahbub.vercel.app`
- **Live API:** `https://turfbook-server-7p85.onrender.com`

## The problem

Booking a turf usually means phone calls, double bookings and cash. TurfBook shows free hours live, takes the payment online, and gives owners one place to manage turfs and approve bookings.

## Roles and dashboards

| Role | Dashboard menu |
|---|---|
| **Player** | Overview (spend, bookings, 7-day chart), My bookings with payment status, Browse turfs |
| **Turf owner** | Overview (turfs, bookings, revenue, charts), My turfs (add, edit, delete), Booking requests (approve, complete, cancel) |
| **Admin** | Overview (users, revenue, charts), Users (change role, block), Payments (all bookings and payment status) |

All dashboards read real data from the database.

## Demo logins

| Role | Email | Password |
|---|---|---|
| Admin | `admin.demo@turf.com` | see `scripts/seed.js` in the server repo (or use the one-click **Admin** button) |
| Turf owner | `owner@turf.com` | `<demo owner password>` (or the one-click button on the login page) |
| Player | `player@turf.com` | `<demo player password>` (or the one-click button) |

**Test payment:** card `4242 4242 4242 4242`, any future expiry, any 3-digit CVC. The booking page has a "Demo payment" panel with copy buttons and a declined-card option.

## Features

- Email and password auth plus Google sign-in. Private routes redirect to login and **come back to the page you wanted** after login.
- Home page with animated sport hero, **server-side search, sport and city filters, price slider, sorting and numbered pagination**.
- Turf details page with a 14-day date picker and hour slots grouped by Morning, Afternoon, Evening and Night. Booked and past slots are disabled.
- Booking form validated in the browser (name, mobile number in Bangladeshi or international format, address) and again on the server.
- Stripe Checkout (test mode), then a receipt card with the booking, the card used (brand and last 4 digits) and an approval progress bar. The receipt can be printed.
- Dashboards for three roles, with stats cards and charts.
- Dark and light mode, remembered per browser.
- Responsive on phone, tablet and laptop, with loading skeletons, empty states and error messages.
- Data fetching and cache with TanStack Query.

## Tech stack

Next.js 16 (App Router), React 19, Tailwind CSS 4, TanStack Query 5. Backend: Express and MongoDB (see the server repo).

## Where the token is stored, and why

The login token is an **httpOnly cookie** set by the server. The frontend never reads or stores it, so page JavaScript (and any XSS bug) cannot steal it. It is not in `localStorage`. The client only asks `GET /api/auth/me` to find out who is logged in.

## Design decision: proxy `/api` through Next.js

`next.config.mjs` rewrites every `/api/*` request to the backend. The browser therefore talks to one origin only.

**Why:** the auth cookie stays first-party, so there are no cross-site cookie, CORS-credentials or `SameSite=None` problems on the live site. It also means reloading a private page such as `/dashboard` works, because the guard asks the server who you are instead of trusting a stored token.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

The server must be running too (see the server README).

### Environment variables

| Name | Purpose |
|---|---|
| `API_URL` | Backend URL the `/api` proxy forwards to (for example `http://localhost:5050`) |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Google OAuth client ID (public by design) |
| `NEXT_PUBLIC_DEMO_PAYMENTS` | `true` shows the test-card helper on the booking page. Set `false` with live Stripe keys. |
| `NEXT_PUBLIC_DEMO_LOGINS` | Shown by default. Set `false` to hide the one-click **Turf owner**, **Player** and **Admin** login buttons. They fill in the login form, and pressing Login calls `POST /api/auth/demo`, so no password is stored in the browser. Turn the endpoint off with `DEMO_LOGINS=off` on the server. |

## Deploy

1. Deploy the server first and note its URL.
2. Deploy this app (for example on Vercel) with `API_URL` set to the server URL and `NEXT_PUBLIC_GOOGLE_CLIENT_ID` set.
3. On the server, set `CLIENT_URL` to the live client URL.
4. In Google Cloud Console, add the live client URL to the OAuth client's authorized JavaScript origins.

## Known limitations

No image upload (owners paste an image link), no email notifications, no automated tests yet.
