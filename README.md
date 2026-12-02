
<div align="center">

# 🐚 Shellfeed

### AI-Powered Security Intelligence Feed

AI curated feed of latest threat news, writeups and videos filtered for relevance and scored for impact.

[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-shellfeed.vercel.app-00ff88?style=for-the-badge&logo=vercel&logoColor=white)](https://shellfeed.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

</div>

---

## 🐚 What is Shellfeed?

Shellfeed is an AI-powered security feed built for ethical hackers who want to spend more time learning and less time searching. Feeds are filtered and scored on learning value, surfacing only the content that makes you sharper.

## 🔥 The Problem

Finding good security content is hard. Not because it doesn't exist because it's buried. There's no ranking, no filter, and no way to tell which content will actually teach you something until you've already wasted the time

**Shellfeed** finds the content that adds real knowledge. Every writeup, video, and news item is scored on learning value, tagged by topic, and ranked. so the deep walkthroughs, the real techniques, and the videos that actually teach surface to the top.

---

## ✨ Features

### Core Pipeline
- **Multi-Domain Aggregation:** Ingests News, Writeups, and Videos from The Hacker News, Infosec Writeup, and YouTube.
- **AI Scoring:** Every article is passed through an LLM pipeline that assigns a relevance score (1–10) and generates a security analysis summary.
- **Content Extraction:** Full article text is scraped and stored as structured JSONB blocks for a clean, ad-free reading experience.

### Frontend Experience
- **Immersive Reading Pages:** Dedicated, full-width reading routes (`/news/[id]`) with typography-optimized layouts (768px golden ratio).
- **Smart Feed Filtering:** GIN-indexed tag filtering (`RCE`, `Malware`, `Web`, etc.) with URL-driven state for shareable filtered views.
- **Optimistic User State:** Local-first bookmarks, read-tracking, and dismissals powered by Zustand + `localStorage` no auth required.
- **Load-More Pagination:** N+1 query trick for accurate end-of-feed detection with smooth auto-scroll to newly loaded items.
- **Randomized Top Feeds:** Cached database queries shuffled server-side to surface fresh content on every visit.
- **Focus Mode Video Player:** A custom drag-to-reveal "Curtain" component that hides the Up Next sidebar for distraction-free watching.
- **Neubrutalist UI:** Thick borders, hard offset shadows, and terminal-inspired aesthetics built on Tailwind CSS v4.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                       DATA SOURCES                          │
│  The Hacker News · Medium · GitHub · YouTube API            │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                   PYTHON / FASTAPI BACKEND                  │
│  1. Scrape raw article/video data                           │
│  2. Extract clean text → JSONB content blocks               │
│  3. LLM scoring (1-10) + reasoning summary                  │
│  4. Insert into Supabase (PostgreSQL)                       │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                      SUPABASE (PostgreSQL)                  │
│  Tables: articles · writeups · videos · raw_*               │
│  Indexes: GIN on tags, B-Tree on score + scored_at          │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│              NEXT.JS 16 APP ROUTER (Frontend)               │
│                                                             │
│  Server Components ──► Drizzle ORM ──► Supabase             │
│  Client Components ──► Zustand ──► localStorage             │
│                                                             │
│  Route Groups:                                              │
│    (dashboard)  → Feed pages with Sidebar + Navbar          │
│    (immersive)  → Reading & Video pages (no Sidebar)        │
│                                                             │
│  Caching: unstable_cache (5-min TTL) + Next.js Router Cache │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Frontend** | Next.js 16 (App Router) | Server Components, streaming UI, edge rendering |
| **Styling** | Tailwind CSS v4 + Base UI | CSS-first config, accessible primitives |
| **State** | Zustand (persist middleware) | Polymorphic local state without auth overhead |
| **Database** | Supabase (PostgreSQL) | JSONB content blocks, GIN indexes, connection pooling |
| **ORM** | Drizzle ORM | Type-safe SQL, schema-first migrations |
| **Backend** | Python / FastAPI | Async scraping, LLM integration, structured insertion |
| **AI** | LLM API | Relevance scoring (1-10) + security analysis generation |

---

## 📂 Project Structure

```
src/
├── app/
│   ├── (dashboard)/              # Feed pages (Sidebar + Navbar layout)
│   │   ├── news/page.tsx         # News feed with tag filtering + pagination
│   │   ├── writeup/page.tsx      # Writeups feed
│   │   ├── video/page.tsx        # Videos feed
│   │   ├── saved/page.tsx        # Bookmarked items (polymorphic local state)
│   │   ├── about/page.tsx        # System architecture + developer bio
│   │   └── layout.tsx            # Dashboard layout wrapper
│   ├── (immersive)/              # Reading & player pages (no Sidebar)
│   │   ├── news/[id]/page.tsx    # Dedicated article reading page
│   │   ├── writeup/[id]/page.tsx # Dedicated writeup reading page
│   │   └── video/[id]/page.tsx   # Video player with "Focus Mode" curtain
│   ├── error.tsx                 # Graceful error boundary
│   ├── not-found.tsx             # 404 page
│   └── globals.css               # Tailwind v4 config + Neubrutalist theme
├── components/
│   ├── home/                     # TopFeeds, FeedSearch
│   ├── news/                     # NewsCard, ArticleReader, ReadTracker
│   ├── writeup/                  # WriteupCard, WriteupReader (Markdown + Prism)
│   ├── video/                    # VideoCard, CurtainReveal, CollapsibleDescription
│   ├── shared/                   # FeedLoader, SaveButton, DismissButton, Sidebar
│   └── ui/                       # Base UI primitives (Button, Sheet, Skeleton, etc.)
├── db/
│   ├── index.ts                  # Drizzle + postgres-js connection (pooler)
│   ├── news/                     # News schema + Data Access Layer
│   ├── writeup/                  # Writeup schema + DAL
│   ├── video/                   # Video schema + DAL
│   └── shared/                   # Cross-domain queries (category counts)
├── stores/
│   └── user-state-store.ts       # Zustand + localStorage (favorites, read, hidden)
├── lib/
│   ├── types.ts                  # Shared types (FeedItem, ContentBlock, tags)
│   └── utils.ts                  # cn() helper + shuffleArray
└── actions/
    └── saved.ts                  # Server Action: polymorphic saved items fetch
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- pnpm
- A Supabase project with the required tables (see schema below)

### Installation

```bash
# Clone the repository
cd shellfeed

# Install dependencies
pnpm install

# Set up environment variables
cp .env.local.example .env.local
# Add your Supabase connection string:
# DATABASE_URL=postgresql://postgres.[id]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres

# Run the development server
pnpm dev
```

### Database Setup

Run the following SQL in your Supabase SQL Editor to create the required tables:

```sql
-- Articles (News)
CREATE TABLE IF NOT EXISTS articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  url TEXT NOT NULL UNIQUE,
  image_url TEXT,
  description TEXT NOT NULL,
  date TEXT,
  tags JSONB DEFAULT '[]',
  score REAL NOT NULL,
  reasoning TEXT,
  scored_at TIMESTAMPTZ DEFAULT NOW(),
  content_blocks JSONB DEFAULT '[]',
  is_read BOOLEAN DEFAULT FALSE,
  is_favorite BOOLEAN DEFAULT FALSE,
  is_not_interested BOOLEAN DEFAULT FALSE
);

-- Writeups
CREATE TABLE IF NOT EXISTS writeups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  url TEXT NOT NULL UNIQUE,
  cover_image TEXT,
  subtitle TEXT,
  pub_date TEXT,
  tags TEXT[] DEFAULT '{}',
  score REAL NOT NULL,
  reasoning TEXT,
  scored_at TIMESTAMPTZ DEFAULT NOW(),
  content_block JSONB DEFAULT '[]',
  is_read BOOLEAN DEFAULT FALSE,
  is_favorite BOOLEAN DEFAULT FALSE
);

-- Videos
CREATE TABLE IF NOT EXISTS videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id TEXT NOT NULL,
  title TEXT NOT NULL,
  url TEXT NOT NULL UNIQUE,
  thumbnail_url TEXT,
  channel_title TEXT,
  published_at TIMESTAMPTZ,
  duration_seconds INTEGER,
  view_count BIGINT,
  description TEXT,
  tags TEXT[] DEFAULT '{}',
  score REAL NOT NULL,
  reasoning TEXT,
  scored_at TIMESTAMPTZ DEFAULT NOW(),
  is_watched BOOLEAN DEFAULT FALSE,
  is_favorite BOOLEAN DEFAULT FALSE
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_articles_tags_gin ON articles USING GIN (tags);
CREATE INDEX IF NOT EXISTS idx_writeups_tags_gin ON writeups USING GIN (tags);
CREATE INDEX IF NOT EXISTS idx_videos_tags_gin ON videos USING GIN (tags);
CREATE INDEX IF NOT EXISTS idx_articles_score ON articles USING BTREE (score DESC);
CREATE INDEX IF NOT EXISTS idx_writeups_score ON writeups USING BTREE (score DESC);
CREATE INDEX IF NOT EXISTS idx_videos_score ON videos USING BTREE (score DESC);
```

---

## 🔑 Key Architectural Decisions

### 1. Server Components over Client Sheets
Originally, article reading used slide-in Sheet overlays with TanStack Query for client-side fetching. We migrated to dedicated Server Component routes (`/news/[id]`) because:
- Zero client-side JavaScript for data fetching
- Better SEO (Google crawls full article HTML)
- Native browser back-button support
- Next.js Router Cache provides instant navigation

### 2. Polymorphic Local State (Zustand)
Instead of requiring authentication to track bookmarks/read-status, we use a Zustand store with `localStorage` persistence. The store holds `{ id, type }` objects, allowing the `/saved` page to fetch only the relevant database tables via a grouped Server Action.

### 3. 5-Minute Cached Randomization
Top feeds are shuffled inside `unstable_cache` so the random selection is cached for 5 minutes. This protects the database from repeated shuffle queries while keeping the content fresh across visits.


---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

</div>