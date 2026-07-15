# LuxeStay — Technical Documentation

## 1. Project Overview

**LuxeStay** is a hotel/property booking web application that lets **Users** browse, search, and book luxury stays, while **Admins** manage properties, bookings, and users through a separate dashboard.

This is a **pure frontend/UI project** — there is no backend, no mock JSON files, and no localStorage persistence. Data (properties, bookings, users) is written directly as static values inside components/constants, purely to demonstrate the UI, component structure, and routing. Nothing is saved between sessions, and admin "actions" (edit/delete/approve) only update state in memory for the current session — refreshing the page resets everything.

The app is built with a **component-based architecture** using **React**, styled with **Material UI (MUI)**, and navigated using **React Router**.

| Item | Choice |
|---|---|
| Frontend Framework | React (functional components + Hooks) |
| UI Library | Material UI (MUI v5/v6) |
| Routing | React Router v6 |
| State Management | Context API + local `useState` (in-memory only) |
| Data | Static/hardcoded values inside components or a `constants/` file — no data layer |
| Auth | UI-only — a simple role toggle/simulated login screen, no real credential checking or session persistence |
| Forms | React Hook Form + Yup/Zod validation |

---

## 2. Architecture: Component-Based Design

Component-based architecture means the UI is broken into small, independent, reusable pieces that each manage their own logic and rendering, then composed together to build full pages.

LuxeStay organizes components in layers:

```
Atoms      → Button, Input, Avatar, Badge, RatingStars
Molecules  → SearchBar, PropertyCard, PriceTag, ReviewItem
Organisms  → Navbar, Footer, PropertyList, BookingForm, AdminSidebar
Templates  → PageLayout, AdminLayout, AuthLayout
Pages      → Home, PropertyDetails, Checkout, AdminDashboard
```

This is the **Atomic Design** pattern layered on top of React's natural component tree — small pieces combine into bigger, page-level components.

---

## 3. Folder Structure

```
luxestay/
├── public/
├── src/
│   ├── assets/                # images, icons, fonts
│   ├── components/
│   │   ├── common/            # Button, Loader, Modal, Toast
│   │   ├── layout/            # Navbar, Footer, Sidebar
│   │   ├── property/          # PropertyCard, PropertyGallery
│   │   └── booking/           # BookingForm, DateRangePicker
│   ├── pages/
│   │   ├── user/               # Home, Search, PropertyDetails, MyBookings, Profile
│   │   └── admin/               # Dashboard, ManageProperties, ManageUsers, Reports
│   ├── layouts/
│   │   ├── MainLayout.jsx      # for normal users
│   │   └── AdminLayout.jsx     # for admin panel (sidebar + topbar)
│   ├── routes/
│   │   ├── AppRoutes.jsx
│   │   ├── PrivateRoute.jsx    # auth guard
│   │   └── AdminRoute.jsx      # role guard
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── BookingContext.jsx
│   ├── hooks/                  # useAuth, useDebounce
│   ├── constants/                # sample data as plain JS/TS constants (properties, users, bookings) — used directly by components, in memory only
│   ├── theme/                   # MUI theme customization
│   ├── utils/                   # formatters, validators
│   └── App.jsx
```

---

## 4. Routing Structure (React Router v6)

```jsx
<Routes>
  {/* Public */}
  <Route path="/" element={<MainLayout />}>
    <Route index element={<Home />} />
    <Route path="search" element={<Search />} />
    <Route path="property/:id" element={<PropertyDetails />} />
    <Route path="login" element={<Login />} />
    <Route path="register" element={<Register />} />
  </Route>

  {/* Authenticated User */}
  <Route element={<PrivateRoute />}>
    <Route path="/booking/:id" element={<Checkout />} />
    <Route path="/my-bookings" element={<MyBookings />} />
    <Route path="/profile" element={<Profile />} />
  </Route>

  {/* Admin Only */}
  <Route element={<AdminRoute />}>
    <Route path="/admin" element={<AdminLayout />}>
      <Route index element={<Dashboard />} />
      <Route path="properties" element={<ManageProperties />} />
      <Route path="bookings" element={<ManageBookings />} />
      <Route path="users" element={<ManageUsers />} />
    </Route>
  </Route>

  <Route path="*" element={<NotFound />} />
</Routes>
```

`PrivateRoute` and `AdminRoute` check the auth context and redirect unauthorized users — this is how the User and Admin areas stay separated inside the same app.

---

## 5. User Module

**Goal:** Discover and book stays.

- **Home** — featured properties, search bar, categories
- **Search/Filter** — location, date range, price, amenities, rating
- **Property Details** — gallery, description, map, reviews, availability calendar
- **Booking/Checkout** — date selection, guest count, price breakdown, **simulated payment step** (a form that validates but does nothing further — no real gateway, no saved record)
- **My Bookings** — upcoming/past bookings, cancel/modify
- **Profile** — personal info, saved properties (wishlist), payment methods
- **Reviews** — leave a review after a stay

## 6. Admin Module

**Goal:** Manage the platform.

- **Dashboard** — KPIs: total bookings, revenue, occupancy rate, charts
- **Manage Properties** — CRUD for listings, upload images, set pricing/availability
- **Manage Bookings** — view/confirm/cancel bookings, refunds
- **Manage Users** — view/suspend users, role management
- **Reports** — revenue reports, booking trends, exportable data
- **Reviews Moderation** — approve/remove inappropriate reviews

> **Note:** Since there's no backend and no localStorage, "Manage Properties/Bookings/Users" means editing in-memory React state seeded from static constants — changes are visible immediately in the UI but disappear on page refresh.

---

## 7. State Management (UI-Only)

With no backend and no persistence layer, state is as simple as it gets:

- **Context API** covers app-wide UI state: `AuthContext` (which role is "logged in" for the session — user or admin), theme.
- **Local `useState`/`useReducer`** inside pages handles everything else: the working list of properties/bookings/users starts from a static constant and is then mutated in memory as the admin adds/edits/deletes during the session.
- **Redux Toolkit** is optional — only worth it if the Admin tables (filtering, sorting, pagination) get complex enough that prop drilling across many components becomes painful.
- Nothing needs to be fetched or cached, so there's no need for React Query or an API layer at all — this project is entirely about component structure, layout, and routing, not data flow to a server.

---

## 8. Advantages of This Approach

**Component-based architecture (React + MUI):**
- **Reusability** — a `PropertyCard` or `Button` is written once and reused across Home, Search, Admin, Wishlist, etc.
- **Maintainability** — bugs and UI changes are isolated to a single component instead of scattered markup.
- **Parallel development** — different developers can build the Navbar, BookingForm, and AdminDashboard at the same time without conflicts.
- **Consistent design** — MUI's theming system enforces consistent colors, spacing, and typography with minimal custom CSS.
- **Faster development** — MUI ships pre-built, accessible components (dialogs, tables, date pickers) so you're not building these from scratch.
- **Testability** — small, isolated components are easier to unit test than large monolithic pages.
- **Clear separation of concerns** — routing decides *what* is shown, layouts decide *structure*, components decide *how* it looks.

**Being UI-only, specifically:**
- **Fastest possible way to build and demo** — no backend, no database, no persistence layer to design; deploy as a single static site (Vercel/Netlify) in minutes.
- **Zero server cost or complexity** — nothing to host, scale, or secure on the backend.
- **Pure focus on component architecture** — since there's no data layer to worry about, all effort goes into structuring components well, which is ideal if the goal is to practice/demonstrate React + MUI architecture itself.

## 9. Disadvantages / Trade-offs

- **Initial setup overhead** — planning a good component hierarchy, theme, and folder structure takes time upfront before real features get built.
- **Bundle size** — MUI (plus its dependencies like Emotion) is heavier than plain CSS or lighter libraries like Tailwind, which can slow initial load if not code-split.
- **Prop drilling** — without Context/Redux, passing data through many nested components gets messy quickly, especially between User and Admin layouts.
- **Over-abstraction risk** — breaking things into too many tiny components too early can make the codebase harder to navigate ("component sprawl").
- **Learning curve** — MUI's theming/override system (`sx` prop, `styled()`, theme tokens) takes time to learn well, and fighting default MUI styles for a very custom design can be slower than writing plain CSS.
- **SEO limitations** — a client-side rendered React app needs extra work (e.g., SSR with Next.js, or prerendering) if public property pages need strong SEO.
- **Two-app complexity in one codebase** — maintaining User and Admin experiences together means route guarding, shared components, and permissions logic must be carefully managed to avoid leaking admin routes/data.

**Being UI-only, specifically:**
- **No real security** — "Admin" access is just a UI role toggle/simulated login with no real credential checking — fine for a demo, not safe for real users or data.
- **Nothing persists** — refreshing the page resets everything (bookings, admin edits, new users) since there's no localStorage or database; every demo starts from the same static data.
- **No real payments, emails, or notifications** — checkout, confirmations, and password resets can only be simulated visually, not actually processed or sent.
- **Not usable as a real product as-is** — this setup is for practicing/demonstrating architecture and UI, not for real users to actually book stays; it would need a real backend before going live.

---

## 10. Build Roadmap

**Phase 1 — Foundation**
1. Set up React app (Vite recommended) + MUI + React Router.
2. Define MUI theme (colors, typography) matching LuxeStay branding.
3. Build layout shells: `MainLayout`, `AdminLayout`, `AuthLayout`.
4. Set up routing skeleton with placeholder pages.

**Phase 2 — Auth & Roles (UI-Only)**
5. Build a simple Login screen — no real credential checking needed; a role selector (User/Admin) or a hardcoded check is enough.
6. Implement `AuthContext` storing which role is "active" for the current session (in memory, no persistence).
7. Build `PrivateRoute` and `AdminRoute` guards based on `AuthContext`.

**Phase 3 — User Features**
8. Create `constants/properties.js` with a handful of sample listings (name, images, price, location, amenities) used directly by components.
9. Home page with featured properties + search bar.
10. Search/filter page with property list + `PropertyCard`, filtering the static array in-memory.
11. Property details page with gallery, availability, reviews (from the same static data).
12. Booking/checkout flow with date picker + a simulated payment step (form validates, then just shows a success screen).
13. My Bookings + Profile pages (can use static/dummy example bookings since there's no real persistence).

**Phase 4 — Admin Features**
14. Admin dashboard with charts/KPIs computed from the static data (e.g., using MUI X Charts or Recharts).
15. Manage Properties — CRUD that mutates the in-memory list via `useState`/`useReducer` (edits are visible immediately, reset on refresh).
16. Manage Bookings and Manage Users tables (MUI DataGrid works well here), same in-memory pattern.

**Phase 5 — Polish**
17. Add loading states (simulated with delays), error boundaries, and toasts/snackbars.
18. Add responsive design pass (mobile nav, admin sidebar collapse).
19. Add tests (Jest + React Testing Library) for key components.
20. Optimize: code-splitting routes with `React.lazy`, image lazy-loading.
21. Deploy as a static site (Vercel/Netlify/GitHub Pages).

---

## 11. Suggested Next Steps

- Design the shape of your data objects first (`Property`, `Booking`, `User`) as plain JS objects in `constants/` — this drives every component's props, so get it right before building UI.
- Keep static data separate from components (in `constants/`, not hardcoded inline everywhere) so it's easy to find and update in one place as you build out pages.
- Since state resets on every refresh, decide upfront which admin actions are worth demonstrating (e.g., add/edit/delete a property) — you don't need every CRUD operation to be "real," just enough to show the pattern working.
- If this ever needs to become a real, usable product later, that's the point to introduce a real backend (Node/Express, Firebase, Supabase, etc.) — until then, keeping data static keeps the project focused purely on component architecture and routing.
