# CREOVA — Digital Identity & Profile Card Studio

**Tagline:** *Create. Express. Stand Out.*  
**Internship Project:** Workora Virtual (Full-Stack Development)  
**Visual Identity:** Dreamy Pastel 3D Universe

CREOVA is a full-stack SaaS web application that allows users to create, customize, generate, save, and share beautiful digital profile cards. This repository contains the complete project state through **Prompt 4** (Foundation & Design System, Complete Authentication System, Public Website & Landing Page, and the 6-Step Profile Creation Studio with server-side HTML generation and MongoDB storage).

---

## Tech Stack

- **Frontend (`client/`):** React 18, Vite, Tailwind CSS, React Router v7, React Hook Form, Zod, Axios, Lucide React
- **Backend (`server/`):** Node.js (ESM), Express 4, MongoDB Atlas, Mongoose, JWT (HttpOnly cookies), bcryptjs, Helmet, CORS, Express Rate Limit, Zod, QRCode, PDFKit

---

## Project Structure

```text
creova/
├── client/                 # React + Vite frontend
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── api/            # Axios client with CSRF double-submit header
│   │   ├── components/
│   │   │   ├── auth/       # AuthShell, PasswordInput, PasswordStrength
│   │   │   ├── brand/      # CreovaLogo (original SVG mark + wordmark)
│   │   │   ├── landing/    # HeroVisual, TemplatesGrid, ProductShowcase, FaqAccordion
│   │   │   ├── layout/     # AppLayout, Navbar, Footer
│   │   │   ├── studio/     # ProfilePreviewCard
│   │   │   └── ui/         # Button, Card, Input, Badge, Loader, EmptyState
│   │   ├── context/        # AuthContext, ToastContext
│   │   ├── pages/          # Home, Login, SignUp, ForgotPassword, ResetPassword, CreateProfile
│   │   ├── routes/         # ProtectedRoute
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── server/                 # Node.js + Express backend
│   ├── src/
│   │   ├── config/         # env.js, db.js
│   │   ├── controllers/    # authController.js, profileController.js
│   │   ├── middleware/     # authMiddleware.js, csrfMiddleware.js, errorHandler.js, validate.js
│   │   ├── models/         # User.js, Profile.js
│   │   ├── routes/         # index.js, healthRoutes.js, authRoutes.js, profileRoutes.js
│   │   ├── utils/          # AppError.js, email.js, generateProfileHtml.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

---

## Environment Variables

### Backend (`server/.env`)
Copy `server/.env.example` to `server/.env` and fill in your values:
- `NODE_ENV` — `development` or `production`
- `PORT` — API port (default `5000`)
- `CLIENT_URL` — Frontend origin for CORS (default `http://localhost:5173`)
- `MONGO_URI` — Your MongoDB Atlas connection string
- `JWT_SECRET` — Long random string for signing JWTs
- `JWT_EXPIRES_IN` — e.g. `7d`
- `COOKIE_SECURE` — `false` for local HTTP, `true` for HTTPS production
- `COOKIE_SAME_SITE` — `lax` (or `none` with `COOKIE_SECURE=true` for cross-site prod)
- `RESET_TOKEN_EXPIRES_MIN` — Password reset token lifetime in minutes (default `15`)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` — Optional SMTP config. When left blank in development, password reset links are printed to the server console for testing.

### Frontend (`client/.env`)
Copy `client/.env.example` to `client/.env`:
- `VITE_API_BASE_URL` — Backend base URL (default `http://localhost:5000/api/v1`)
- `VITE_APP_NAME` — `CREOVA`

---

## How to Run Locally

```bash
# 1. Start the Backend
cd server
cp .env.example .env
# Edit .env with your MONGO_URI and JWT_SECRET
npm install
npm run dev

# 2. Start the Frontend (in a second terminal)
cd client
cp .env.example .env
npm install
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend Health Check: `http://localhost:5000/api/v1/health`

---

## Completed Modules (Prompts 1–4)
1. **Prompt 1 — Foundation, Brand Identity & Design System:** Original CREOVA SVG logo, Dreamy Pastel 3D Tailwind theme, reusable UI primitives, Express/Mongoose architecture, all 13 planned routes.
2. **Prompt 2 — Complete Authentication System:** Registration, login (with Remember Me), logout (`tokenVersion` invalidation), HttpOnly JWT cookies, double-submit CSRF protection, rate limiting, forgot/reset password flow, AuthContext, ToastContext, and ProtectedRoute.
3. **Prompt 3 — Public Website & Landing Page:** Auth-aware responsive navbar with mobile drawer, 3D floating hero composition, 3-step How It Works, Product Showcase, 10-card Features grid, 7 interactive Template cards linking to `/create?template=...`, Why CREOVA, sample testimonials, interactive FAQ accordion, final CTA, and multi-column footer.
4. **Prompt 4 — Profile Creation Studio (Workora Core):** 6-step accessible HTML form, live React preview, photo upload validation, dynamic skills/interests/education/projects lists, Node.js validation + XSS-safe backend HTML generator (`generateProfileHtml.js`), MongoDB `Profile` model, Save Draft, and Generate Profile redirecting to `/customize/:id`.

---

## Audit & Security Notes (Post-Prompt 4)
- **Draft & Mass-Assignment Protection:** `POST /api/v1/profiles/draft` is validated with strict Zod (`profileDraftSchema`) and explicitly allow-listed in `profileController.js` so unexpected fields (e.g., `user`, `slug`, `role`) cannot be injected.
- **Profile Image Handling (Base64 Prototype):** Only JPG, PNG, and WebP images (under 2MB) or safe `http(s)://` URLs are accepted. SVG data URIs are explicitly blocked to prevent stored XSS. *Limitation:* Base64 images increase MongoDB document size (~33% overhead) and are intended for prototype/internship use only; for production scale, migrate uploads to S3/Cloudinary.
- **Public Profile Endpoint:** `GET /api/v1/profiles/public/:slug` returns only profiles where `status === 'published'` and `visibility === 'public'`, stripping internal `user` and `__v` fields. Draft and private profiles remain protected.
- **Backend Tests:** Run `cd server && npm test` (uses Node.js built-in `node:test` runner) to execute validation, XSS escaping, CSRF, and auth middleware tests.
- **Lockfiles:** Generate `package-lock.json` by running `npm install` in both `server/` and `client/`.
