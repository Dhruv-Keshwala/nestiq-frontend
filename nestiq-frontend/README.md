# NESTIQ Frontend — React + Vite

The auth (login/signup) page and a basic dashboard shell, built with
React Router for navigation and a small Auth Context for session state.
Talks to the `nestiq-backend` Express API.

## 1. Install

```bash
cd nestiq-frontend
npm install
```

## 2. Configure environment

```bash
cp .env.example .env
```

By default `VITE_API_BASE_URL=http://localhost:4000` — change it if your
backend runs somewhere else.

## 3. Start the backend first

This app expects `nestiq-backend` running on port 4000 (see its own README).

## 4. Run the dev server

```bash
npm run dev
```

Opens on **http://localhost:5173** by default.

## 5. Build for production

```bash
npm run build
```

Outputs static files to `dist/` — deploy these to any static host
(Vercel, Netlify, S3 + CloudFront, etc.). Remember to set
`VITE_API_BASE_URL` to your deployed backend's real URL before building.

---

## Project structure

```
src/
  main.jsx                 Entry point
  App.jsx                  Routes: /auth, /dashboard (protected)
  index.css                 Global design tokens (colors, fonts, radii)
  api/
    client.js                fetch wrapper for the backend, ApiError class
  context/
    auth-context.js          React context object
    AuthContext.jsx           AuthProvider — holds user/token, login/register/logout
  hooks/
    useAuth.js                useAuth() — read auth state anywhere
    useToast.js                useToast() — small floating toast messages
  components/
    ProtectedRoute.jsx        Redirects to /auth if not logged in
    PasswordInput.jsx          Text input with show/hide toggle
    Toast.jsx                  Toast UI (pair with useToast)
  pages/
    AuthPage.jsx / .css        Login + signup screen
    Dashboard.jsx / .css        Placeholder home screen after login
```

## How auth works

1. `AuthProvider` (wraps the whole app in `App.jsx`) holds `user` and `token`
   in React state, mirrored to `localStorage` so a refresh doesn't log you out.
2. On first load, if a token exists, it's verified against `GET /api/auth/me`
   — an expired or revoked token is cleared automatically.
3. `register()` / `login()` call the backend, store the returned token + user,
   and the calling page (`AuthPage`) navigates to `/dashboard`.
4. `ProtectedRoute` wraps `/dashboard` (and any future page that needs a
   logged-in user) — it redirects to `/auth` if there's no valid session.
5. `logout()` calls `POST /api/auth/logout` (revokes the session server-side)
   then clears local state.

## Adding a new protected page

```jsx
// in App.jsx
<Route
  path="/listings"
  element={
    <ProtectedRoute>
      <Listings />
    </ProtectedRoute>
  }
/>
```

Inside `Listings.jsx`, call `const { user, token } = useAuth();` and pass
`token` to any `api.*` calls that need `Authorization: Bearer <token>`.

## Design system

All colors, radii, and fonts live as CSS variables in `src/index.css`
(`--accent`, `--bg-page`, `--radius-pill`, etc.) — ported exactly from the
original `nestiq-auth.html` so every new page automatically matches the
NESTIQ brand. Page-specific styles (like `AuthPage.css`) should only add
layout/structure, not redefine colors.
