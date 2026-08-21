# 🏛️ CivicSense — AI-Powered Civic Intelligence Platform

**Not a complaint box. A governance tool.**

CivicSense is a civic-issue reporting platform that uses AI to categorize issues, community validation to prioritize them, and public scorecards to hold authorities accountable.

> **This repository is the frontend.** The REST API lives in a separate repo → [chizaram25/civicsense-backend](https://github.com/chizaram25/civicsense-backend)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 **AI Auto-Analysis** | Gemini 2.0 Flash analyzes a photo + description → categorizes the issue, grades severity, and calculates an impact score (0–100) with a suggested municipal department |
| 🗺️ **Interactive Map** | Browse all reports on a live Leaflet map with severity-based markers, plus a heatmap and location-based filters |
| 📍 **Nearby Reports** | Geospatial lookup (`$nearSphere`) surfaces issues within a radius of any location |
| 👍 **Community Validation** | Upvote reports — issues with community backing rise to the top (milestone alerts at 50 votes) |
| ✅ **Resolution Verification** | When officials mark an issue "resolved," citizens confirm the fix — 2+ verifications auto-flips the report to **verified** |
| 🏘️ **Ward Scorecards** | Public dashboard comparing response time, resolution time, and citizen satisfaction per ward |
| 🔮 **Predictive Insights** | AI + analytics detect emerging trends — "Drainage reports up 300% in Ward B after rain" |
| 📊 **Live Analytics** | 30-day trend charts, category breakdowns, and a report heatmap |
| 📱 **Offline PWA** | Report issues without internet — installable, with a service worker and app manifest |
| 📲 **SMS / WhatsApp Alerts** | Twilio-powered notifications for status changes, verification requests, and upvote milestones |

---

## 🏗️ Architecture

CivicSense is a **decoupled two-tier app**:

```
┌─────────────────────┐        ┌──────────────────────────┐
│   civicsense        │  HTTP  │   civicsense-backend     │
│  (Next.js 16 SPA)   │ ─────► │  (Express REST API)      │
│  Vercel             │  JSON  │  Render                  │
└─────────────────────┘        │   ┌─────────────────┐    │
                               │   │ MongoDB Atlas    │    │
                               │   │ Gemini / Cloudinary │ │
                               │   │ Twilio (SMS/WA)  │    │
                               │   └─────────────────┘    │
                               └──────────────────────────┘
```

- The frontend is a pure client (no API routes) that calls the Express backend via `NEXT_PUBLIC_API_URL`.
- Auth is **JWT-based** — the token is stored in `localStorage` and sent as a `Bearer` token.

---

## 🛠️ Tech Stack

**Frontend (this repo)**

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19 + TypeScript |
| Styling | Tailwind CSS 4 |
| Maps | Leaflet + react-leaflet (OpenStreetMap) |
| Charts | Chart.js + react-chartjs-2 |
| PWA | Service Worker + Web App Manifest |

**Backend ([civicsense-backend](https://github.com/chizaram25/civicsense-backend))**

| Layer | Technology |
|---|---|
| Runtime | Node.js + Express + TypeScript |
| Database | MongoDB Atlas + Mongoose |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| AI | Google Gemini 2.0 Flash |
| Image Storage | Cloudinary |
| Notifications | Twilio (SMS + WhatsApp) |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- A running instance of the [backend](https://github.com/chizaram25/civicsense-backend) (see its README)

### Installation

```bash
# Clone the repo
git clone https://github.com/chizaram25/civicsense.git
cd civicsense

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local

# Point the frontend at your backend
# (edit NEXT_PUBLIC_API_URL in .env.local)

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

The frontend only needs one variable:

```env
# URL of the Express backend
NEXT_PUBLIC_API_URL=http://localhost:4000

# Public base URL of this app
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

All database, AI, Cloudinary, and Twilio credentials live in the **backend** `.env`.

---

## 📁 Project Structure

```
civicsense/
├── app/
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home
│   ├── manifest.ts           # PWA manifest
│   ├── providers.tsx
│   ├── auth/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── report/
│   │   ├── page.tsx          # New report form
│   │   └── [id]/page.tsx     # Report detail
│   ├── map/page.tsx          # Interactive map
│   ├── dashboard/page.tsx    # Scorecards + analytics
│   └── profile/page.tsx      # User profile + notification prefs
├── components/
│   ├── ui/                   # Design system (Button, Card, Badge, Modal, Toast, …)
│   ├── layout/               # Navbar, Footer, BottomNav (floating pill)
│   ├── home/                 # Hero, StatsBar, RecentReports
│   ├── report/               # ReportCard, AIAnalysisCard, StatusTimeline, VerifyResolution
│   ├── map/                  # IssueMap, MapFilters
│   └── dashboard/            # DashboardOverview, WardScorecard, WardAnalytics, TrendChart, CategoryBreakdown, PredictiveInsights
├── lib/
│   ├── api.ts                # API client (talks to the Express backend)
│   └── utils.ts
├── hooks/                    # useReports, useWardStats, useGeolocation, useOffline, useInView
├── types/index.ts            # Shared TypeScript types
└── public/
    ├── sw.js                 # Service Worker (PWA)
    └── icons/                # PWA icons
```

---

## 🎥 Demo Flow

1. **Register** — Create a citizen or official account
2. **Report** — Snap a photo of a civic issue → AI categorizes it → impact score calculated → ward auto-assigned by location
3. **Map** — Browse all reported issues on the interactive map
4. **Upvote** — Validate important issues in your community
5. **Track** — Follow status changes: Submitted → Acknowledged → In Progress → Resolved
6. **Verify** — Confirm that resolved issues are actually fixed
7. **Dashboard** — View ward scorecards, trends, and predictive insights

---

## 🔗 Related

- **Backend API:** [github.com/chizaram25/civicsense-backend](https://github.com/chizaram25/civicsense-backend)

---

## 📄 License

Built as a capstone project. All rights reserved.
