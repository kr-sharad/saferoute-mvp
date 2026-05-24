# SafeRoute

Women's safety navigation web app (college MVP). Safety heatmap, incident reporting, SOS via WhatsApp, journey mode timer, profile & trusted contacts.

## Tech stack

- React + Vite (JavaScript)
- Tailwind CSS
- React Router
- Leaflet / react-leaflet (OpenStreetMap)
- Firebase Auth + Firestore

## File structure

```
saferoute/
├── public/
├── src/
│   ├── components/
│   │   ├── auth/          ProtectedRoute
│   │   ├── feed/          IncidentCard
│   │   ├── layout/        AppLayout, BottomNav
│   │   ├── map/           SafetyMap, HeatmapCircles
│   │   ├── risk/          RiskWidget
│   │   ├── sos/           SOSButton, SOSCountdown
│   │   └── ui/            Button, Card, Input, …
│   ├── context/           AuthContext
│   ├── hooks/             useGeolocation, useSOS, useIncidents, useContacts
│   ├── pages/             Splash, Login, Home, Report, Journey, Profile, Feed
│   ├── services/          firebase.js
│   └── utils/             demoData, riskAnalysis, whatsapp, format
├── .env.example
├── vercel.json
└── package.json
```

## Setup

### 1. Install dependencies

```bash
cd C:\Users\shara\Projects\saferoute
npm install
```

### 2. Firebase (optional for demo)

1. Create a project at [Firebase Console](https://console.firebase.google.com/).
2. Enable **Email/Password** authentication.
3. Create a **Firestore** database (test mode is fine for MVP).
4. Copy config into `.env` (see `.env.example`).

```bash
cp .env.example .env
# Edit .env with your Firebase keys
```

**Firestore rules (dev-friendly):**

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /incidents/{id} {
      allow read: if true;
      allow create: if request.auth != null;
    }
    match /contacts/{id} {
      allow read, write: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
    }
  }
}
```

Create composite index if prompted when ordering incidents by `timestamp`.

### 3. Run locally

```bash
npm run dev
```

Open the URL shown (usually `http://localhost:5173`).

**Without Firebase:** use **Continue in Demo Mode** on the login screen. Heatmap, SOS, journey, and UI work with demo data.

### 4. Deploy to Vercel

1. Push the repo to GitHub.
2. Import project in [Vercel](https://vercel.com).
3. Framework preset: **Vite**
4. Add environment variables (`VITE_FIREBASE_*`) in project settings.
5. Deploy — `vercel.json` handles SPA routing.

```bash
npm run build
npm run preview
```

## Environment variables

| Variable | Description |
|----------|-------------|
| `VITE_FIREBASE_API_KEY` | Firebase API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | `project.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | Project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Sender ID |
| `VITE_FIREBASE_APP_ID` | App ID |

## Routes

| Path | Screen |
|------|--------|
| `/` | Splash / landing |
| `/login` | Login & signup |
| `/home` | Map, heatmap, risk card, SOS |
| `/report` | Report incident |
| `/journey` | Journey mode timer |
| `/profile` | Profile & trusted contacts |
| `/feed` | Recent incidents |

## Testing checklist

- [ ] `npm run dev` starts without errors
- [ ] Splash → Login → Demo mode → Home
- [ ] Map loads with OSM tiles and colored zone circles
- [ ] Tap zone popup shows name, report count, risk level
- [ ] Risk widget shows score and “Simulated AI Analysis” label
- [ ] SOS: 5s countdown → Cancel works → Complete opens WhatsApp
- [ ] Report form submits (success toast); new item appears in Feed
- [ ] Journey: start timer → “I’m Safe” stops → or wait for auto SOS
- [ ] Profile: save name; add/edit/delete contact
- [ ] Feed lists incidents with severity badges
- [ ] Bottom nav highlights active tab
- [ ] Layout looks good at ~390px width
- [ ] `npm run build` succeeds

## Notes

- **AI risk** is deterministic (nearby report counts + hardcoded Bangalore zones), not ML.
- **SOS** uses `wa.me` with primary trusted contact phone when set.
- Geolocation denied → falls back to Bangalore center; SOS message still sends without map link.
