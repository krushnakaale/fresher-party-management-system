<div align="center">

# 🎓 Fresher's Party Management System

### Registration · Online Payments · Digital QR Passes · Entry Verification

A full-stack event management application for organizing college fresher's parties — from student registration to payment confirmation, pass generation, and gate-entry tracking.

[![React](https://img.shields.io/badge/React-18-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-API-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Frontend-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[![Source Code](https://img.shields.io/badge/Source_Code-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/krushnakaale/fresher-party-management-system)
[![Issues](https://img.shields.io/badge/Report_an_Issue-D73A49?style=for-the-badge&logo=github&logoColor=white)](https://github.com/krushnakaale/fresher-party-management-system/issues)
[![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](LICENSE)

**Built by [Krushna Kale](https://github.com/krushnakaale)**

</div>

---

## 01 // Overview

**Fresher's Party Management System** is a full-stack application designed to coordinate student event registrations, Razorpay payments, one-time QR entry passes, and the event's administrative workflows in one system.

It provides two distinct experiences:

- **Student portal:** View event details, submit registration, make payment, check payment status, and view a digital entry pass.
- **Admin and volunteer portal:** Review event activity, manage registrations and payments according to role, scan QR passes, and track gate entries.

> **Project status:** This repository contains an MVP implementation. Source code and documentation describe intended behavior; production readiness and end-to-end integrations should be tested before hosting a real event.

## 02 // Key Features

| Area | Implemented capability |
| --- | --- |
| Event information | Event name, ticket price and currency from backend configuration |
| Student registration | Form validation and registration ID creation |
| Payment flow | Server-created Razorpay orders; webhook-based payment confirmation |
| Digital passes | QR-code passes created after confirmed payment |
| Gate entry | Pass token verification and single-entry tracking |
| Administration | Dashboard, student records, payments and entry logs |
| Access control | Separate SUPER_ADMIN and VOLUNTEER permissions |
| Notifications | Optional email and WhatsApp pass-link integrations |

### Student experience

1. Open the event homepage.
2. Complete the registration form using student and contact details.
3. Pay through Razorpay Checkout.
4. Wait for server-side payment confirmation.
5. Access the digital QR pass through its private link.
6. Present the QR code to an authorized volunteer at the venue.

### Administration and gate operations

- **SUPER_ADMIN:** Dashboard, registrations, payments, entry scanner, entry logs and volunteer account management through an API endpoint.
- **VOLUNTEER:** Dashboard summary, QR scanner and entry logs; student and payment management routes are restricted.
- **QR validation:** A pass must be checked server-side; the front end does not independently grant entry.

## 03 // Application Workflow

```text
                   COLLEGE EVENT
                         |
              Student Registration
                         |
                Razorpay Checkout
                         |
             Verified Payment Webhook
                         |
                 Digital QR Pass
                         |
                  Entry Scanner
                         |
                Entry Verification
                         |
                    Entry Logs
```

**Payment confirmation is server-controlled.** A browser success page by itself does not mark a registration as paid.

## 04 // Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18, Vite, Tailwind CSS |
| Routing and requests | React Router, Axios |
| QR scanning | html5-qrcode |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Payments | Razorpay |
| Authentication | JWT, Argon2, HTTP-only cookies |
| QR generation | qrcode, Node.js crypto |
| Notifications | Nodemailer, optional WhatsApp API |

## 05 // Run Locally

### Requirements

- A compatible Node.js installation and npm (Node.js 20.19+ or 22.12+ is recommended for the Vite 7 toolchain)
- MongoDB instance or MongoDB Atlas database
- Razorpay test credentials and a webhook secret
- Optional SMTP and WhatsApp credentials for notifications

### 1. Clone the repository

```bash
git clone https://github.com/krushnakaale/fresher-party-management-system.git
cd fresher-party-management-system
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a **server/.env** file. The repository currently does **not** contain a tracked `.env.example`, so create it manually:

```dotenv
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret

RAZORPAY_KEY_ID=your_test_key_id
RAZORPAY_KEY_SECRET=your_test_key_secret
RAZORPAY_WEBHOOK_SECRET=your_test_webhook_secret

EVENT_NAME=Fresher's Night
EVENT_TICKET_PRICE=300
EVENT_CURRENCY=INR

# Optional email notifications
# SMTP_HOST=
# SMTP_PORT=587
# SMTP_USER=
# SMTP_PASS=
# SMTP_FROM=

# Optional WhatsApp notifications
# WHATSAPP_API_URL=
# WHATSAPP_API_TOKEN=
```

Replace example values with your own configuration. Do not commit credentials or student information.

### 3. Seed the first administrator

The project includes a one-time script at `server/src/utils/createAdmin.js`. Provide `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` and, optionally, `SEED_ADMIN_NAME` as environment variables **before** running:

```bash
npm run seed:admin
```

The script requires an email and password, connects to MongoDB, and skips creating an account when that email already exists. Use a strong password, and keep these credentials private.

### 4. Start the backend

From the `server/` directory:

```bash
npm run dev
```

The default API port is **5000**. Check the health endpoint:

```text
http://localhost:5000/api/health
```

### 5. Configure and start the frontend

In another terminal, from the repository root:

```bash
cd client
npm install
```

Create **client/.env**:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

**Important:** Set `VITE_API_URL` explicitly for local development. The current Axios fallback points to a hosted backend rather than localhost.

Start the frontend:

```bash
npm run dev
```

Open **http://localhost:5173**.

### 6. Configure Razorpay payment confirmation

The backend expects the `payment.captured` webhook event at:

```text
POST /api/payments/webhook
```

Configure the webhook URL and matching `RAZORPAY_WEBHOOK_SECRET` in your Razorpay test dashboard. For local testing, use an appropriately secured HTTPS endpoint reachable by Razorpay. **Do not use live financial transactions while validating the project.** A completed checkout alone is not sufficient to generate a paid pass.

## 06 // Routes and Access

### Frontend pages

| Path | Access |
| --- | --- |
| `/` | Public landing page |
| `/register` | Student registration |
| `/payment-success` | Payment status experience |
| `/payment-failed` | Payment failure experience |
| `/pass/:token` | Token-based pass view |
| `/admin/login` | Admin/volunteer login |
| `/admin/dashboard` | Authenticated dashboard |
| `/admin/students` | SUPER_ADMIN |
| `/admin/payments` | SUPER_ADMIN |
| `/admin/scanner` | Authorized admin/volunteer |
| `/admin/entries` | Authorized admin/volunteer |

### Backend API overview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | API health |
| GET | `/api/event` | Public event details |
| POST | `/api/registrations` | Student registration and payment order |
| GET | `/api/registrations/:registrationId/status` | Payment status |
| POST | `/api/payments/webhook` | Razorpay event processing |
| GET | `/api/pass/:token` | Retrieve a pass using its token |
| POST | `/api/auth/login` | Admin authentication |
| GET | `/api/auth/me` | Current authenticated administrator |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/admin/dashboard` | Dashboard summary |
| GET | `/api/admin/registrations` | Student records (SUPER_ADMIN) |
| GET | `/api/admin/payments` | Payment records (SUPER_ADMIN) |
| GET | `/api/admin/entries` | Entry logs |
| GET / POST | `/api/admin/volunteers` | Volunteer management (SUPER_ADMIN) |
| POST | `/api/verify-entry` | Verify and record entry |

The backend enforces authentication/authorization on protected routes. The volunteer creation API exists; a dedicated volunteer creation form is not included in the current frontend.

## 07 // Project Architecture

```text
fresher-party-management-system/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/
│   │   │   ├── common/
│   │   │   ├── layout/
│   │   │   └── student/
│   │   ├── context/
│   │   ├── pages/
│   │   │   └── admin/
│   │   ├── routes/
│   │   └── services/
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
├── LICENSE
└── README.md
```

## 08 // Security and Deployment Notes

The application includes several security-focused mechanisms, including Argon2 password hashing, JWT session cookies, role-based authorization, request validation, rate limiting, Helmet, CORS, MongoDB sanitization, and hashed QR tokens.

**Before deploying to a real audience:**

- Set strong production secrets and configure secure cookies, HTTPS and a correctly allowed frontend origin.
- Test webhook signature validation, duplicates, payment amounts, race conditions and failed notifications with the payment provider's test environment.
- Test QR reuse prevention and role restrictions across both UI and API endpoints.
- Confirm the deployment's cross-origin cookie and CSRF protections, as well as how logs and student records are retained.
- Configure SMTP/WhatsApp integrations and verify delivery independently.
- Run integration, security and operational tests; no automated test suite is present in the tracked project tree.
- Confirm that your deployment meets applicable privacy requirements before collecting student contact or payment information.

**Deployment targets:** The frontend has a Vercel configuration; the Express server needs a persistent Node.js host and a reachable MongoDB instance. These are deployment options, not claims that the current deployment has been tested.

## 09 // Roadmap

Potential future improvements:

- Admin interface to create and manage volunteer accounts
- Event configuration editor for authorized admins
- Automated integration tests for payment and entry flows
- More reporting and data export tools
- Improved monitoring and notification retries

These items are **planned enhancements**, not currently documented as finished features.

## 10 // About the Developer

**Krushna Kale — Software Developer & Technology Enthusiast**

I focus on building practical applications that connect user-friendly interfaces with thoughtful backend architecture. My projects explore full-stack development, workflow automation, data management, and software engineering practices.

This project reflects my interest in designing an end-to-end system: from student-facing registration and payment flows to role-based administration and secure digital entry verification.

**Focus areas:** Full-Stack Development · JavaScript · Backend APIs · Automation · Practical Software Solutions

<div align="center">

### Connect With Me

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/krushnakaale)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/krushnakaale)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/krushnakaale/)
[![Portfolio](https://img.shields.io/badge/Portfolio-222222?style=for-the-badge&logo=vercel&logoColor=white)](https://krushnakaale.vercel.app/)

</div>

## License

Released under the [MIT License](LICENSE).

---

<div align="center">

**Designed & developed by [Krushna Kale](https://github.com/krushnakaale)**

*Building useful applications through continuous learning and thoughtful engineering.*

</div>
