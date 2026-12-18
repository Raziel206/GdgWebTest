# GDGC MSIT — Chapter Website & Member Portal

Official web platform for **Google Developer Groups on Campus — Meghnad Saha Institute of Technology (MSIT), Kolkata**. Built with a clean Google-inspired design system, responsive layout, persistent Light/Dark mode, Firebase Authentication, Cloud Firestore member management, and a restricted Admin Console.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Data Model & Security Rules](#data-model--security-rules)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Deployment (Firebase Hosting & Firestore)](#deployment-firebase-hosting--firestore)
- [Customizing Content & Assets](#customizing-content--assets)

---

## Features

### 1. Chapter Landing Page (`/`)
- **Hero & Stats Snapshot:** Chapter overview with live metrics (`1,810+` chapter members, `24+` events, `30+` team members, `6` technical domains), flagship event preview, and a continuous domain ticker.
- **Community Overview & Milestones:** Photo collage showcasing campus study jams, workshops, and chapter milestones (`2024–2026`).
- **Interactive Domain Explorer:** Switch between **Web Development**, **AI & ML**, **App & Flutter**, **Google Cloud**, **UI/UX Design**, and **Content & Management** to inspect tech stacks, recent highlights, leads, and direct domain pre-filled registration links.
- **Filterable Events & Detail Modal:** Filter chapter events by category (*All*, *AI & ML*, *Cloud & Web*, *Design & Hackathons*) and inspect event summaries via an accessible modal (`Escape` to close).
- **Team Highlights Roster:** Filterable leadership showcase across domains with LinkedIn and X links.
- **Member Voices, Blog & FAQ:** Student testimonials, featured Medium publication (*Tech Winter Break*), and an interactive FAQ accordion.
- **Light / Dark Theme Toggle:** Defaults to clean Light Mode with persistent preference stored in `localStorage` (`gdgc-theme`).

### 2. Member Portal (`/portal`)
- **Registration & Login:** Email/Password authentication powered by Firebase Auth.
- **Collected Member Details:** Full Name, Email, Password, College Roll / Student ID, Year & Department, Primary Domain, GitHub / LinkedIn URL, and Motivation.
- **Digital Chapter Card & Profile Sync:** Signed-in members can view their membership status and update their track, department, profile link, and motivation directly in Cloud Firestore.

### 3. Restricted Admin Console (`/admin`)
- **Role-Gated Access:** Protected at both the UI layer and server-side in `firestore.rules` (only authorized admins can list all member records or update member statuses).
- **Member Directory & Management:**
  - Live summary metrics (total registered members, top preferred domain, core candidate count).
  - Real-time search (by name, email, roll ID, or department) and domain filtering.
  - Inline member status updates (`Active`, `Pending Review`, `Core Candidate`).
  - Full-record inspection modal and one-click **CSV Export**.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React 19, TypeScript, React Router DOM 7 |
| **Styling & Icons** | Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React |
| **Build & Lint** | Vite 8, TypeScript (`tsc -b`), Oxlint |
| **Authentication** | Firebase Authentication (Email/Password) |
| **Database** | Cloud Firestore (`members` & `admins` collections) |
| **Hosting** | Firebase Hosting (SPA rewrites via `firebase.json`) |

---

## Project Structure

```text
├── public/
│   ├── assets/
│   │   ├── brand/                 # Chapter logos & community gallery photos
│   │   ├── events/                # Event posters & banners
│   │   └── team/                  # Team & domain lead portraits
│   └── favicon.svg                # 4-color geometric GDG favicon
├── src/
│   ├── components/
│   │   ├── BrandMark.tsx          # Header geometric GDG emblem & wordmark
│   │   ├── CommunityVoicesSection.tsx
│   │   ├── ConnectSection.tsx
│   │   ├── DomainsSection.tsx
│   │   ├── EventsSection.tsx
│   │   ├── FirebaseNoticeBanner.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── OverviewSection.tsx
│   │   ├── TeamSection.tsx
│   │   └── ThemeToggle.tsx
│   ├── context/
│   │   ├── appContexts.ts         # React contexts & hooks (useTheme, useAuth)
│   │   ├── AuthContext.tsx        # Firebase Auth listener & profile hydration
│   │   └── ThemeContext.tsx       # Light/Dark mode state & localStorage sync
│   ├── data/
│   │   └── chapterData.ts         # Chapter copy, stats, domains, events, team, FAQ
│   ├── lib/
│   │   ├── accents.ts             # Google 4-color accent token mappings
│   │   ├── firebase.ts            # Firebase app initialization & env config
│   │   ├── firebaseErrors.ts      # User-friendly Firebase Auth/Firestore errors
│   │   └── memberService.ts       # Member & admin Auth + Firestore operations
│   ├── pages/
│   │   ├── HomePage.tsx           # Full landing page composition
│   │   ├── MemberPortalPage.tsx   # Member registration, login & profile editor
│   │   └── AdminDashboardPage.tsx # Restricted organizer directory & CSV export
│   ├── types/
│   │   └── chapter.ts             # Shared TypeScript interfaces & types
│   ├── App.tsx                    # Router & layout shell
│   ├── index.css                  # Tailwind v4 theme tokens & animations
│   └── main.tsx                   # Application entry point
├── .env.example                   # Environment template
├── .firebaserc                    # Firebase project alias configuration
├── firebase.json                  # Firebase Hosting & Firestore rules config
├── firestore.rules                # Server-side Firestore access control rules
├── index.html
├── package.json
└── vite.config.ts
```

---

## Data Model & Security Rules

### Firestore Collections
- **`members/{uid}`**
  Stores registered student profiles:
  `uid`, `fullName`, `email`, `rollNumber`, `yearDepartment`, `domain`, `profileUrl`, `motivation`, `role` (`"member"`), `status` (`"Active" | "Pending Review" | "Core Candidate"`), `createdAt`.
- **`admins/{uid}`**
  Allowlist of authorized organizer UIDs (managed via Firebase Console or Admin SDK).

### Security Enforcement (`firestore.rules`)
- Members can **read** and **create** only their own `members/{uid}` document (`role` locked to `'member'`).
- Members can **update** their own non-privileged fields, while `role` and `status` remain protected from self-escalation.
- Only authorized admins (listed in `admins/{uid}` or matching the configured admin email) can list all `members`, update member `status`, or delete records.

---

## Getting Started

### Prerequisites
- Node.js `v20+` and `npm`
- A Firebase project with **Authentication (Email/Password)** and **Cloud Firestore** enabled

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd GdgWebTest
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your Firebase Web App SDK credentials:
```bash
cp .env.example .env
```

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

> **Security Note:** Vite embeds `VITE_*` variables into the client bundle. For public production deployments, avoid relying on shared default credentials in frontend builds—grant admin access via `admins/{uid}` documents in Firestore and manage credentials securely.

### 3. Run Locally
```bash
npm run dev
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Type-checks with `tsc -b` and builds production assets to `dist/` |
| `npm run lint` | Runs `oxlint` across the codebase |
| `npm run preview` | Previews the production `dist/` build locally |

---

## Deployment (Firebase Hosting & Firestore)

1. Confirm your Firebase project ID in `.firebaserc`.
2. Build and deploy Hosting + Firestore rules:
   ```bash
   npx firebase-tools login
   npm run build
   npx firebase-tools deploy --only hosting,firestore:rules
   ```

---

## Customizing Content & Assets

All chapter copy, statistics, domain tracks, event listings, team members, testimonials, blog posts, and FAQ entries are centralized in `src/data/chapterData.ts`.

To swap event banners, team portraits, or community photos:
1. Place the new image inside `public/assets/events/`, `public/assets/team/`, or `public/assets/brand/`.
2. Update the corresponding image path in `src/data/chapterData.ts`.
