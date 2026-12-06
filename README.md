# SolarClean

**Solar Panel Monitoring and Cleaning Service Marketplace** — Expo / React Native dual-role UI for an FYP prototype.

This repo is **Phase 1: UI + mock data**. There is no live Laravel API, camera IoT, or AI inference yet. Customers and providers share one app and switch by role at login.

---

## Features

### Customer
- Home dashboard (panel / dirty / alert counts)
- Panel monitoring, add panel, detection detail (dust, bird droppings, scratches, clean)
- Alerts (from home bell or Profile → Alerts)
- Cleaning marketplace (search, rating filter, provider profile, book service)
- Bookings list + detail (cancel pending, leave review on completed)
- Profile & sign out

### Provider
- Dashboard with pending requests
- Accept / reject booking requests
- Availability schedule
- Services list + add / edit offerings
- Customer reviews (Profile → Reviews)
- Business profile & sign out

### Shared
- Role-based auth (login / register)
- Seeded mock accounts and marketplace data (Zustand store)
- Loading / empty / error patterns on list screens

---

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | Expo SDK 58 + React Native |
| Routing | Expo Router (`app/`) |
| State | Zustand |
| Language | TypeScript |
| Builds | EAS (`eas.json`) |

---

## Prerequisites

- Node.js 20+ recommended
- npm (repo includes `package-lock.json`)
- [Expo Go](https://expo.dev/go) on a phone **or** Android emulator / iOS Simulator
- Optional: [EAS CLI](https://docs.expo.dev/eas/) for cloud APK / IPA builds

---

## Quick start

```bash
git clone https://github.com/arslan2419/solarclean.git
cd solarclean
npm install
npx expo start
```

Then:

1. Scan the QR code with **Expo Go** (same Wi‑Fi as your laptop), **or**
2. Press `a` for Android emulator / `i` for iOS Simulator, **or**
3. Press `w` for a quick web smoke test

### Useful scripts

```bash
npm start                 # same as npx expo start
npx expo start --android  # open Android emulator
npx expo start --ios      # open iOS Simulator
npx tsc --noEmit          # typecheck
```

### Android emulator helper (optional)

If you use the included script:

```bash
chmod +x scripts/run-on-emulator.sh
./scripts/run-on-emulator.sh
```

Ensure an emulator is already running and disk space is available (full disk can hang `adb wait-for-device`).

---

## Demo accounts

All passwords: **`password`**

| Role | Email | Notes |
|------|-------|--------|
| Customer | `customer@demo.com` | Main customer — panels, alerts, bookings |
| Customer | `omar@demo.com` | Secondary customer |
| Provider | `provider@demo.com` | GreenSpark Clean |
| Provider | `provider2@demo.com` | SunShield Services (4.2★ — useful for `4.5+` filter) |

On the login screen:

1. Tap **Customer** or **Provider** first (autofills the matching demo email).
2. Enter password `password`.
3. Tap **Sign in**.

Register creates a local mock user only (not persisted across app reloads unless you extend the store).

---

## How to test (team guide)

Use the full checklist here:

**[docs/TEAM_TEST_GUIDE.md](docs/TEAM_TEST_GUIDE.md)**

Suggested ~15–20 minute path:

1. Customer login → Home → Monitoring → Alerts  
2. Marketplace → book → Bookings (cancel / review)  
3. Sign out → Provider login → Requests → Availability → Services → Reviews  

Walkthrough of what changed during UI build:

**[docs/CHANGELOG_WALKTHROUGH.md](docs/CHANGELOG_WALKTHROUGH.md)**

---

## Project layout

```text
app/
  (auth)/          Login & register
  (customer)/      Customer tabs + stacks (home, monitor, market, bookings, profile)
  (provider)/      Provider tabs + stacks (home, requests, schedule, services, profile)
  index.tsx        Role redirect entry
src/
  components/      Shared UI
  hooks/           e.g. useMockList
  mocks/           Seed fixtures
  store/           Zustand app store
  theme/           Colors, spacing, typography
  types/           Shared TypeScript types
  utils/           Helpers (navigation, etc.)
docs/              Team test guide & changelog walkthrough
scripts/           Emulator helpers
eas.json           EAS build profiles
```

Non-route code lives under `src/`. Screens live under `app/`.

---

## EAS builds (optional)

Configured profiles in `eas.json`:

| Profile | Use |
|---------|-----|
| `development` | Dev client |
| `preview` | Internal Android APK |
| `production` | Store-oriented build |

Example:

```bash
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile preview
```

Native `ios/` and `android/` folders are **not** committed (Continuous Native Generation). Configure native options in `app.json` / plugins.

---

## Scope / out of scope (Phase 1)

**In scope**

- Dual-role UI flows with realistic mock data  
- Navigation, validation, and list/detail UX suitable for demos and FYP review  

**Out of scope (later phases)**

- Real backend (Laravel / REST)  
- Camera / IoT panel capture  
- On-device or cloud AI defect detection  
- Payments, push notifications, production auth  

---

## License

Private FYP assignment repository. Ask the owner before redistributing.
