# 🏛️ CivicSense — AI-Powered Civic Intelligence Platform

**Not a complaint box. A governance tool.**

CivicSense is a civic-issue reporting platform that uses AI to categorize issues, community validation to prioritize them, and public scorecards to hold authorities accountable.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 **AI Auto-Analysis** | Gemini AI analyzes photos → categorizes issue, assesses severity, calculates impact score |
| 🗺️ **Interactive Map** | Browse all reported issues on a live map with severity-based markers |
| 👍 **Community Validation** | Upvote existing reports — issues with community backing rise to the top |
| ✅ **Resolution Verification** | When authorities mark "fixed," citizens verify the fix is real |
| 🏘️ **Ward Scorecards** | Public dashboard comparing response times, resolution rates, and satisfaction by ward |
| 🔮 **Predictive Insights** | AI detects emerging trends — "Drainage reports up 300% in Ward B after rain" |
| 📱 **Offline PWA** | Report issues without internet — auto-syncs when back online |
| 📲 **SMS/WhatsApp Alerts** | Twilio-powered notifications for status changes and verification requests |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend + API** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS 4 + Custom Design System |
| **Database** | MongoDB Atlas + Mongoose |
| **AI** | Google Gemini 2.0 Flash |
| **Image Storage** | Cloudinary |
| **Auth** | NextAuth.js (Credentials + JWT) |
| **Maps** | Leaflet (OpenStreetMap) |
| **Charts** | Chart.js + react-chartjs-2 |
| **Notifications** | Twilio (SMS + WhatsApp) |
| **Deployment** | Vercel |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (free tier works)
- Cloudinary account (free tier works)
- Google Gemini API key
- Twilio account (optional, for SMS)

### Installation

```bash
# Clone the repo
cd civicsense

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local

# Fill in your API keys in .env.local
# Then start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

```env
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/civicsense
NEXTAUTH_SECRET=your-random-secret
NEXTAUTH_URL=http://localhost:3000
GEMINI_API_KEY=your-gemini-key
CLOUDINARY_CLOUD_NAME=your-cloud
CLOUDINARY_API_KEY=your-key
CLOUDINARY_API_SECRET=your-secret
TWILIO_ACCOUNT_SID=your-sid       # optional
TWILIO_AUTH_TOKEN=your-token      # optional
TWILIO_PHONE_NUMBER=+1234567890   # optional
TWILIO_WHATSAPP_NUMBER=+1234567890 # optional
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 📁 Project Structure

```
civicsense/
├── app/
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication
│   │   ├── reports/       # Report CRUD + upvote + verify + nearby
│   │   ├── wards/         # Ward data + stats
│   │   ├── analytics/     # Trends + heatmap
│   │   ├── notifications/ # SMS/WhatsApp
│   │   └── upload/        # Cloudinary uploads
│   ├── auth/              # Login + Register pages
│   ├── report/            # Report form + detail
│   ├── map/               # Interactive map
│   ├── dashboard/         # Ward scorecards + analytics
│   └── profile/           # User profile + preferences
├── components/
│   ├── ui/                # Design system (Button, Card, Badge, Modal, etc.)
│   ├── layout/            # Navbar, Footer, BottomNav
│   ├── report/            # ReportCard, StatusTimeline, AIAnalysisCard
│   ├── map/               # IssueMap, MapFilters
│   ├── dashboard/         # WardScorecard, TrendChart, PredictiveInsights
│   └── home/              # Hero, StatsBar, RecentReports
├── lib/
│   ├── models/            # Mongoose models (Report, User, Ward, Notification)
│   ├── mongodb.ts         # MongoDB connection
│   ├── gemini.ts          # Gemini AI integration
│   ├── cloudinary.ts      # Image upload
│   ├── twilio.ts          # SMS/WhatsApp
│   ├── auth.ts            # NextAuth config
│   ├── analytics.ts       # Predictive engine
│   └── utils.ts           # Helpers
├── hooks/                 # Custom React hooks
├── types/                 # TypeScript types
├── public/sw.js           # Service Worker (PWA)
├── middleware.ts           # Auth middleware
└── README.md
```

---

## 🎥 Demo Flow

1. **Register** — Create a citizen or official account
2. **Report** — Snap a photo of a civic issue → AI categorizes it → impact score calculated
3. **Map** — Browse all reported issues on the interactive map
4. **Upvote** — Validate important issues in your community
5. **Track** — Follow status changes: Submitted → Acknowledged → In Progress → Resolved
6. **Verify** — Confirm that resolved issues are actually fixed
7. **Dashboard** — View ward scorecards and predictive insights

---

## 📄 License

Built as a capstone project. All rights reserved.
