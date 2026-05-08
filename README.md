# OrbitalX

OrbitalX is a futuristic space intelligence dashboard built with React, Vite, Tailwind CSS, Framer Motion, Zustand, Leaflet, Recharts, Axios, Lucide, and React Hot Toast.

## Features

- Cinematic hero with animated orbital visuals, glassmorphism, mesh lighting, and live system indicators
- ISS tracking dashboard with trajectory history, speed estimation, telemetry cards, and a Leaflet dark-mode map
- People-in-space panel with animated astronaut cards
- News dashboard with search, sort, caching, skeleton loading states, and category styling
- Orbital AI chat assistant constrained to current dashboard state
- Dark/light theme persistence via `localStorage`
- Responsive desktop sidebar and mobile bottom navigation
- Vercel serverless API routes for ISS, people, news, and AI requests

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local env file:

```bash
cp .env.example .env
```

3. Add your secrets to `.env`:

```bash
VITE_NEWS_API_KEY=your_newsapi_key
VITE_AI_TOKEN=your_huggingface_token
```

4. Start the app:

```bash
npm run dev
```

## Production notes

- For full live data on deployment, add `VITE_NEWS_API_KEY` and `VITE_AI_TOKEN` in Vercel project environment variables.
- The client never reads these secrets directly. The Vercel API routes read them server-side through `process.env`.
- `api/iss.js` and `api/people.js` proxy Open Notify HTTP endpoints so the frontend can stay HTTPS-safe.
- If an API is unavailable during local Vite development, the dashboard falls back to demo-safe telemetry and crew data so the UI remains usable.

## Build

```bash
npm run build
```

## Project structure

```text
src/
├── components/
├── pages/
├── layouts/
├── hooks/
├── services/
├── store/
├── utils/
├── animations/
├── assets/
├── styles/
├── constants/
├── data/
└── lib/
```
