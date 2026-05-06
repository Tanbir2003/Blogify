# BLOGIFY — Full Stack Creator Platform

A complete blog + live streaming platform built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui.

## Quick Start

```bash
npm install
npm run dev
# Open http://localhost:3000
```

**Demo account:** `demo@example.com` / `password123`

## All Pages

| Route | Description |
|-------|-------------|
| `/` | Home feed with latest articles |
| `/blog` | Browse all articles |
| `/blog/[slug]` | Read article + comments + likes |
| `/create` | Write article with AI tools |
| `/streams` | Browse live streams |
| `/stream/[id]` | Watch stream + live chat |
| `/create-stream` | Set up a stream |
| `/go-live/[id]` | 🎥 Broadcaster studio (camera + mic) |
| `/dashboard` | Creator analytics |
| `/profile/[username]` | User profile with articles & streams |
| `/login` | Sign in |
| `/register` | Create account |

## Live Streaming (WebRTC)

1. Go to `/create-stream` → fill in title → click **Continue to Studio**
2. Allow camera & microphone when prompted
3. Click **Go Live** — your stream starts
4. Share the `/stream/[id]` link with viewers
5. Viewers watch in real-time via WebRTC peer-to-peer

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript  
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Charts:** Recharts
- **Live Video:** WebRTC (getUserMedia + RTCPeerConnection)
- **Signaling:** REST API polling (no Socket.io needed)
- **Storage:** In-memory (global singleton — swap with PostgreSQL + Prisma for production)

## Project Structure

```
app/
├── (auth)/           login, register
├── (main)/           all main pages with Header
│   ├── page.tsx      home feed
│   ├── blog/         blog list + article detail
│   ├── create/       article editor + AI tools
│   ├── streams/      streams browser
│   ├── stream/       viewer page (WebRTC)
│   ├── go-live/      broadcaster studio
│   ├── create-stream/ stream setup
│   ├── dashboard/    analytics
│   └── profile/      user profiles
├── api/              all API routes
│   ├── auth/         login, register
│   ├── blogs/        CRUD + comments + likes
│   ├── streams/      CRUD + WebRTC signaling
│   ├── chat/         stream chat messages
│   ├── users/        profile by ID or username
│   ├── ai/           draft gen, improve, SEO
│   └── analytics/    dashboard stats
├── contexts/         AuthContext
└── globals.css
components/
├── Header.tsx        nav with Go Live button
└── ui/               shadcn/ui components
lib/
└── store.ts          in-memory data store
```
