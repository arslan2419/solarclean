# SolarClean — Changelog Walkthrough

**Project:** Solar Panel Monitoring & Cleaning Service Marketplace (FYP)  
**Phase:** UI-complete with mock data (no live API / camera / AI yet)  
**Stack:** React Native + Expo (SDK 58), Expo Router, TypeScript, Zustand  
**Date:** 4 March 2026

This walkthrough is the product changelog for Phase 1: what was built, where it lives, and how to click through every case.

---

## 1. What changed (summary)

| Area | Change |
|------|--------|
| App bootstrap | Greenfield Expo app named **SolarClean** with Expo Router |
| Auth | Login, register, forgot-password with Customer / Provider roles |
| Customer app | Home, monitoring, alerts, marketplace, bookings, reviews, profile |
| Provider app | Dashboard, booking requests, availability, services, reviews, profile |
| Data | Full mock fixtures + Zustand store (swap-ready for Laravel later) |
| UI states | Shared loading / empty / error / success toggles on major lists |
| Docs | README + this walkthrough |

**Out of scope this phase:** Laravel API, IoT camera upload, YOLO/AI inference, real push notifications, payments.

---

## 2. How to run & demo accounts

```bash
npm install
npx expo start
```

| Role | Email | Password |
|------|-------|----------|
| Customer | `customer@demo.com` | `password` |
| Provider | `provider@demo.com` | `password` |

On login, select **Customer** or **Provider**, then sign in. Role chips also autofill the matching demo email.

---

## 3. Architecture at a glance

```
app/
  (auth)/          → login, register, forgot-password
  (customer)/      → tabs: Home · Monitor · Market · Bookings · Profile (+ Alerts)
  (provider)/      → tabs: Home · Requests · Schedule · Services · Profile (+ Reviews)
src/
  mocks/data.ts    → seed users, panels, detections, bookings, etc.
  store/appStore.ts→ auth + mutable mock state
  components/ui.tsx→ shared Button, Card, Empty/Error/Loading, MockStateBar
  theme/           → SolarClean design tokens (teal + amber)
  types/           → domain models
  hooks/useMockList.ts → list screens honor mock UI state
```

Auth guard: logged-out users → `(auth)/login`. Customer → `(customer)/*`. Provider → `(provider)/*`.

---

## 4. Customer walkthrough

### 4.1 Auth
1. Open app → Login.
2. Switch role chip **Customer** / **Provider** (demo emails fill automatically).
3. Invalid password → error banner.
4. **Create account** → register as customer or provider.
5. **Forgot password** → success card, or force error via demo toggle / email containing `fail`.

### 4.2 Home
- Greeting, panel health stats, unread alert badge.
- CTA when cleaning is recommended → marketplace.
- Latest scan cards per panel (dust / bird droppings / scratches / clean).
- Bell → Alerts.

### 4.3 Panel monitoring
| Screen | Cases covered |
|--------|----------------|
| Panel list | success, empty, error, loading (Mock UI state) |
| Add panel | validation (name, location, kW) |
| Panel detail | status badge, latest image, issue badges, history |
| Detection detail | dust / bird / scratch rows, recommendation, book CTA |

Seeded detection mix:
- **High dust + bird droppings** → cleaning recommended  
- **Clean panel** → no action  
- **Scratches** → maintenance notice  
- **Low dust** → monitor only  

### 4.4 Alerts
- Unread / read styling.
- Types: dust, bird droppings, scratch, booking, maintenance.
- Tap to mark read; **Mark all read**.
- Empty inbox via Mock UI state → empty.

### 4.5 Marketplace
1. Search + rating filters (`All` / `4+` / `4.5+`).
2. Provider detail → services, availability, reviews.
3. **Book this service** → pick panel, slot, address, notes.
4. Demo toggles: force booking failure; form validation on address.
5. Success → booking detail (`pending`).

### 4.6 Bookings & reviews
- Filters: all / pending / confirmed / completed / cancelled / rejected.
- Detail: cancel (pending/confirmed), leave review (completed only).
- Already-reviewed completed booking shows confirmation state.
- Empty filter states via Mock UI state or empty status tabs.

### 4.7 Profile
- Edit name / phone / address.
- Notification preference switches (UI only).
- Shortcuts to alerts & panels.
- Sign out → login.

---

## 5. Provider walkthrough

### 5.1 Home
- Business name, pending / upcoming / rating stats.
- Pending request preview → Requests.
- Shortcuts: services, availability, reviews.
- New-provider friendly empty messaging when no jobs/reviews.

### 5.2 Booking requests
- Filters: pending (default), confirmed, completed, rejected, all.
- Detail: customer, address, schedule, notes.
- Linked AI detection summary when booking came from a scan.
- **Accept** → confirmed; **Reject** (optional note) → rejected; **Mark completed**.

### 5.3 Availability (Schedule)
- Weekly slots with on/off switches.
- Warning when no slots enabled.

### 5.4 Services
- List active/inactive offerings.
- Add / edit (name, description, price, duration) with validation.
- Activate / deactivate.

### 5.5 Reviews
- Star ratings + comments from customers.
- Empty state when none.

### 5.6 Business profile
- Edit business name, bio, service area.
- Demo force-save-error toggle.
- Sign out.

---

## 6. Mock UI state (all major lists)

On screens with the amber **Mock UI state** bar:

| State | What you see |
|-------|----------------|
| `success` | Normal seeded data |
| `empty` | Empty-state illustration + CTA |
| `error` | Error panel + Retry |
| `loading` | Spinner stays visible |

Use this to demo every list edge case without changing code.

---

## 7. File-level changelog

### Added
- `app/(auth)/*` — auth flows  
- `app/(customer)/*` — full customer feature set  
- `app/(provider)/*` — full provider feature set  
- `src/types/index.ts` — domain types  
- `src/theme/index.ts` — colors, typography, status helpers  
- `src/mocks/data.ts` — demo fixtures  
- `src/store/appStore.ts` — Zustand store  
- `src/components/ui.tsx` — shared UI kit  
- `src/hooks/useMockList.ts` — mock list state helper  
- `src/utils/mockApi.ts` — delay / format helpers  
- `README.md`, `docs/CHANGELOG_WALKTHROUGH.md`  

### Updated
- `app.json` — app renamed to SolarClean, light UI, splash tint  
- `package.json` — Expo Router app + `zustand`, `@expo/vector-icons`  

### Removed / replaced
- Default Expo tabs template (`(tabs)`, sample components/constants)

---

## 8. Suggested demo script (5–7 min)

1. Login as **customer@demo.com**.  
2. Home → show cleaning CTA → open a dirty panel → detection detail.  
3. Toggle Mock UI state on Monitor list (empty / error).  
4. Alerts → mark one read.  
5. Marketplace → book GreenSpark → see pending booking.  
6. Bookings → filter statuses → open completed → leave review (if not reviewed).  
7. Sign out → login as **provider@demo.com**.  
8. Accept a pending request → toggle a schedule slot → edit a service.  
9. Open Reviews → Profile → sign out.

---

## 9. Next phase (not in this changelog)

1. Replace `src/mocks` + store actions with Laravel API clients.  
2. Camera image upload → backend → AI detection results.  
3. Real push notifications for alerts and booking updates.  
4. Persist auth (SecureStore) and harden forms.

---

## 10. EAS build note

Android preview builds were started on EAS. Download links appear only after a build reaches **finished**. Check:

https://expo.dev/accounts/arslan_eas_6/projects/sherry-assignment/builds

Until then, use `npx expo start` for local demo.
