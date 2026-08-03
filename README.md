<<<<<<< HEAD
# 🎓 Fresher's Party Management System

A full-stack MVP for running a college fresher's party end-to-end: student
registration, Razorpay payments, secure QR entry passes, and an admin panel
with a live QR scanner for gate entry.

Built with **React + Vite + Tailwind** (frontend) and **Node + Express +
MongoDB** (backend), following a security-first design:

- Passwords hashed with **Argon2**
- Admin sessions via **JWT in HTTP-only, secure cookies** (never exposed to
  client JS)
- Payment status can **only** be set to `PAID` by a **signature-verified
  Razorpay webhook** — never trusted from the browser
- QR codes carry a **random secure token**; only its **SHA-256 hash** is
  stored in the database
- Entry marking uses an **atomic MongoDB update** (`findOneAndUpdate`) to
  prevent the same pass being scanned twice at the same instant
- **Role-based access**: `SUPER_ADMIN` sees everything; `VOLUNTEER` only gets
  the QR scanner and entry logs — no student personal data
- Rate limiting, Helmet, CORS, Mongo sanitization, and input validation on
  every write endpoint

---

## 📁 Project Structure

```
fresher-party-system/
├── server/     → Express API (see server/README below via .env.example)
└── client/     → React frontend (Vite + Tailwind)
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local install or a free MongoDB Atlas cluster)
- A Razorpay account (test mode is fine to start) — get your Key ID, Key
  Secret, and set up a webhook
- (Optional) SMTP credentials for email, and a WhatsApp Cloud API token for
  WhatsApp notifications — the app works fine without these, it'll just log
  a failed notification status instead of blocking anything

### 1. Backend Setup

```bash
cd server
npm install
cp .env.example .env
```

Open `.env` and fill in:
- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — any long random string (e.g. `openssl rand -hex 32`)
- `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` — from your Razorpay dashboard
- `RAZORPAY_WEBHOOK_SECRET` — set this when you create the webhook (step 3)
- `CLIENT_URL` — `http://localhost:5173` for local dev
- SMTP / WhatsApp values if you want live notifications

Create your first admin account (Super Admin):

```bash
SEED_ADMIN_NAME="Your Name" SEED_ADMIN_EMAIL="admin@college.edu" SEED_ADMIN_PASSWORD="a-strong-password" npm run seed:admin
```

Start the API:

```bash
npm run dev
```

The API runs on `http://localhost:5000`.

### 2. Frontend Setup

```bash
cd client
npm install
cp .env.example .env
```

`VITE_API_URL` defaults to `http://localhost:5000/api` — update if your
backend runs elsewhere.

```bash
npm run dev
```

The site runs on `http://localhost:5173`.

### 3. Razorpay Webhook (required for payments to actually confirm)

Payments are only marked `PAID` when Razorpay's webhook fires — the
frontend "success" screen just polls status, it never sets it. For local
testing, expose your backend with a tunnel (e.g. `ngrok http 5000`) and add
a webhook in the Razorpay Dashboard:

- URL: `https://<your-tunnel>/api/payments/webhook`
- Event: `payment.captured`
- Copy the **Webhook Secret** shown there into `RAZORPAY_WEBHOOK_SECRET` in
  `server/.env`

In production, point it at your real deployed backend URL instead.

---

## 👥 Using the App

**Students** go to `/` → view event details → `/register` → fill the form →
pay via Razorpay Checkout → once the webhook confirms payment, they get an
email (and WhatsApp, if configured) with their QR pass, and can also view
pass status at `/pass/:token`.

**Admins/Volunteers** log in at `/admin/login`:
- `SUPER_ADMIN` — full dashboard, student list, payments, QR scanner, entry
  logs, and can create more admin/volunteer accounts (add an endpoint call
  to `POST /api/admin/volunteers` — there's no UI form for this yet by
  design, keep it to trusted setup)
- `VOLUNTEER` — QR scanner + entry logs only, exactly per the security plan

---

## 🛠 Development Order (if extending this)

Mirrors the original plan: Setup → DB models → Admin auth → Registration →
Razorpay → Passes → Notifications → Admin dashboard → QR scanner → Security
hardening → Testing → Deployment.

## 📦 Deployment Notes

- **Frontend** → Vercel / Netlify (`npm run build` → deploy `client/dist`)
- **Backend** → Render / Railway (set all `.env` vars in the platform's
  dashboard, never commit `.env`)
- **Database** → MongoDB Atlas
- In production set `NODE_ENV=production` so cookies are `Secure` and
  `SameSite=strict`, and make sure `CLIENT_URL` matches your real deployed
  frontend origin exactly (CORS is locked to it)

## ⚠️ Before Going Live

- Rotate `JWT_SECRET` and all Razorpay/SMTP secrets away from any test
  values
- Switch Razorpay from test mode to live mode keys
- Double-check the webhook URL points at your production backend
- Create Volunteer accounts only through the trusted `POST
  /api/admin/volunteers` endpoint (Super Admin only) — don't expose open
  admin signup anywhere
=======
# fresher-party-management-system
Full-stack event management system for college fresher's parties — student registration, Razorpay payments, secure QR entry passes, and an admin dashboard with live QR scanning. Built with React, Node.js, Express, and MongoDB.
>>>>>>> f1808d4828b564db946c42309a8fbc3ac022f7d8
