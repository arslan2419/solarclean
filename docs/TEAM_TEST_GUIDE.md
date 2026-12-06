# SolarClean — Team Test Guide

Share this with anyone testing the Phase 1 UI (mock data only — no real backend, camera, or AI).

**App:** SolarClean (Expo / React Native)  
**Build type:** UI prototype with seeded mock data  
**Last updated:** December 2026

---

## 1. How to open the app

### Option A — Expo Go (recommended for quick checks)
1. Install **Expo Go** on your phone (Android / iOS).
2. Ask the developer for the current Expo URL (e.g. `exp://192.168.x.x:8081`) or QR code.
3. Phone and laptop must be on the **same Wi‑Fi**.
4. Open the link / scan the QR in Expo Go.

### Option B — Android emulator
```bash
cd solarclean
npx expo start --android
```

### Option C — Web (smoke only)
```bash
cd solarclean
npx expo start --web
```

---

## 2. Demo accounts

All passwords: **`password`**

| Role | Email | What you should see |
|------|-------|---------------------|
| Customer (main) | `customer@demo.com` | Panels, alerts, bookings, marketplace |
| Customer (secondary) | `omar@demo.com` | Limited customer data |
| Provider (main) | `provider@demo.com` | GreenSpark Clean dashboard & requests |
| Provider (secondary) | `provider2@demo.com` | Second provider account |

**Important:** On the login screen, tap the correct role chip first:

- **Customer** before signing in as a customer  
- **Provider** before signing in as a provider  

Then tap **Sign in**.

---

## 3. Suggested test order (≈ 15–20 min)

1. Customer login → Home  
2. Monitoring + detections  
3. Alerts  
4. Marketplace → book a service  
5. My Bookings (filters + cancel / review)  
6. Customer profile + sign out  
7. Provider login → Home  
8. Accept / reject a request  
9. Availability + Services  
10. Provider reviews + sign out  

---

## 4. Customer flows

### 4.1 Login & Home
| Step | Action | Expected |
|------|--------|----------|
| 1 | Open app | Login screen with SolarClean branding |
| 2 | Select **Customer**, email `customer@demo.com`, password `password` | Fields autofill when you tap Customer |
| 3 | Tap **Sign in** | Lands on **Home** (not stuck loading / no crash) |
| 4 | Check greeting | “Hello, Ayesha” (or first name) |
| 5 | Check stats | Panels / Need clean / Alerts counts |
| 6 | Check CTA | “Cleaning recommended” if dirty panels exist |
| 7 | Tap bell icon | Opens **Alerts** |

### 4.2 Panel monitoring
| Step | Action | Expected |
|------|--------|----------|
| 1 | Open **Monitor** tab | List of panels (Rooftop, Garage, Carport, …) |
| 2 | Open **Rooftop Array A** | Latest scan image + dust / bird badges |
| 3 | Open a detection from history | Detail shows dust / bird droppings / scratches rows |
| 4 | If recommendation is clean | **Book a cleaning service** CTA works |
| 5 | Open **Carport Array** | Scratch / maintenance style messaging |
| 6 | Open **Garage Panels** | Clean / healthy state |
| 7 | Tap **Add panel** | Form validates empty fields; save adds a panel |

### 4.3 Alerts
| Step | Action | Expected |
|------|--------|----------|
| 1 | Open Alerts (bell or Profile → View alerts) | List of dust / bird / scratch / booking alerts |
| 2 | Tap an unread alert | Marks as read (style changes) |
| 3 | Tap **Mark all read** | Unread badges clear |

### 4.4 Marketplace & booking
| Step | Action | Expected |
|------|--------|----------|
| 1 | Open **Market** tab | Providers load (not endless spinner) |
| 2 | Search e.g. `GreenSpark` | List filters |
| 3 | Tap rating chip `4.5+` | Only higher-rated providers |
| 4 | Open **GreenSpark Clean** | Services, availability, reviews |
| 5 | Tap **Book this service** on a service | Booking form opens |
| 6 | Pick panel + time slot + address | Confirm enabled |
| 7 | Tap **Confirm booking** | Success → can open booking detail (`pending`) |

### 4.5 My bookings
| Step | Action | Expected |
|------|--------|----------|
| 1 | Open **Bookings** tab | List loads (not endless spinner) |
| 2 | Filter **pending / confirmed / completed / cancelled / rejected** | Correct items per status |
| 3 | Open a **pending** or **confirmed** booking | **Cancel booking** available |
| 4 | Cancel it | Status becomes cancelled |
| 5 | Open a **completed** booking (if not reviewed) | **Leave a review** available |
| 6 | Submit stars + comment | Saved; reopening shows “already reviewed” |

### 4.6 Profile & logout
| Step | Action | Expected |
|------|--------|----------|
| 1 | Open **Profile** | Email shown; edit name / phone / address |
| 2 | Save profile | “Saved” confirmation |
| 3 | Toggle notification switches | UI toggles (mock only) |
| 4 | **Sign out** | Returns to login |

---

## 5. Provider flows

### 5.1 Login & Home
| Step | Action | Expected |
|------|--------|----------|
| 1 | Select **Provider**, `provider@demo.com` / `password` | Sign in |
| 2 | Home loads | Business name **GreenSpark Clean** |
| 3 | Stats | Pending / Upcoming / Rating |
| 4 | Pending preview cards | Tap opens request detail |

### 5.2 Booking requests
| Step | Action | Expected |
|------|--------|----------|
| 1 | Open **Requests** | Default filter shows pending |
| 2 | Open a pending request | Customer, address, time, notes |
| 3 | If AI detection linked | Detection summary visible |
| 4 | Tap **Accept** | Status → confirmed |
| 5 | Open another pending → **Reject** (optional note) | Status → rejected |
| 6 | Open a confirmed job → **Mark completed** | Status → completed |

### 5.3 Availability
| Step | Action | Expected |
|------|--------|----------|
| 1 | Open **Schedule** | Weekly slots listed |
| 2 | Toggle a slot off/on | Switch updates immediately |
| 3 | Turn all slots off | Warning: no open slots |

### 5.4 Services
| Step | Action | Expected |
|------|--------|----------|
| 1 | Open **Services** | Active/inactive offerings listed |
| 2 | Tap **Add service** | Empty fields show validation errors |
| 3 | Fill name, description, price, duration → Save | New service appears |
| 4 | Edit an existing service | Changes save |
| 5 | Deactivate / Activate | Badge updates |

### 5.5 Reviews & profile
| Step | Action | Expected |
|------|--------|----------|
| 1 | Home → **Customer reviews** (or Profile → View reviews) | Star ratings + comments |
| 2 | Profile → edit business name / bio / area → Save | Confirmation |
| 3 | **Sign out** | Back to login |

---

## 6. Negative / edge cases (quick)

| Case | How to test | Expected |
|------|-------------|----------|
| Wrong password | Login with `wrong` | Error message, stay on login |
| Wrong role chip | Customer chip + `provider@demo.com` | Login fails / invalid |
| Empty register fields | Create account → leave blanks | Field validation errors |
| Forgot password success | Valid email → Send | Success card |
| Forgot password error | Email containing `fail`, or use “force error” | Error message |
| Empty bookings filter | Filter a status with no items | Empty state, not crash |
| Marketplace no results | Search nonsense text | Empty state + clear filters |

---

## 7. What is *not* real yet (set expectations)

Do **not** file bugs for these — they are out of scope for this phase:

- Real API / Laravel backend  
- Live camera uploads  
- Real AI detection (results are seeded)  
- Real push notifications / emails  
- Real payments  
- GPS / live maps  

---

## 8. Bug report template

When reporting an issue, include:

```
Device / OS:
Entry method: Expo Go / Emulator / Web
Account used:
Role chip selected:
Screen:
Steps:
Expected:
Actual:
Screenshot / recording: (if possible)
```

---

## 9. Pass criteria for Phase 1

- [ ] Customer can log in and browse Home / Monitor / Market / Bookings without crash  
- [ ] Market and Bookings lists load content (not infinite loading)  
- [ ] Customer can create a booking end-to-end  
- [ ] Provider can accept and reject a request  
- [ ] Provider can toggle availability and manage services  
- [ ] Sign out works for both roles  
- [ ] No “Mock UI state” debug bar visible  

---

## 10. Contacts / repo

- Project folder: `sherry-assignment`  
- Walkthrough changelog: `docs/CHANGELOG_WALKTHROUGH.md`  
- Demo password for all seeded users: `password`
