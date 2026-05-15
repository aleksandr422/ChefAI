# ChefAI

Cook with what you have. Enter your ingredients (or photograph them) and ChefAI suggests recipes, walks you through each step with timers, and answers cooking questions in a built-in chat with **Шеф ChefAI** powered by OpenAI.

## Stack

- React 18 + Vite + TypeScript
- Zustand (cross-platform state)
- OpenAI `gpt-4o-mini` via Vercel serverless function (`api/chat.ts`)

## Project structure

```
api/chat.ts                — Vercel serverless function (server-only OpenAI call)
src/core/                  — pure TypeScript: types, data, store, hooks, services
src/styles/                — CSS tokens + globals (web-only)
src/components/, screens/  — React + DOM markup
legacy/index.html          — original single-file mockup
```

The `src/core/` layer has zero DOM dependencies and is intended to be reused
in a future React Native / Expo port. Only `src/styles/`, `src/components/`,
and `src/screens/` need to be re-implemented for native.

## Setup

```bash
npm install
```

## Local development

There are two ways to run the app locally.

### 1. Frontend only — `npm run dev`

```bash
npm run dev
```

Opens Vite on http://localhost:5173. The chat will return
**«Кажется, я отвлёкся, попробуй ещё раз 🤔»** because no `/api/chat`
endpoint exists in pure Vite — that's expected.

Use this mode when you're working on UI/animations/screens and don't need
real chat replies.

### 2. Full stack — `vercel dev`

To exercise the chat against the real OpenAI API locally:

1. Install the Vercel CLI once globally:

   ```bash
   npm install -g vercel
   ```

2. Copy the env template and fill in your key:

   ```bash
   cp .env.local.example .env.local
   # edit .env.local — paste your sk-... key from https://platform.openai.com/api-keys
   ```

3. Run the combined dev server:

   ```bash
   npm run dev:vercel
   # or directly: vercel dev
   ```

   Vercel CLI starts both Vite **and** the serverless `api/chat.ts` on
   http://localhost:3000. The first run will ask you to link the project.

`.env.local` is gitignored. Never commit it.

## Deployment

Deploy to Vercel:

1. Push to GitHub, then **Import Project** on
   [vercel.com](https://vercel.com/new) — select this repository.
   Vercel auto-detects the Vite framework and the `api/` folder.
2. Open **Project → Settings → Environment Variables** and add:

   | Name | Value | Environments |
   | --- | --- | --- |
   | `OPENAI_API_KEY` | `sk-...` | Production, Preview, Development |

3. Redeploy (or push a new commit). The chat will hit `/api/chat`, which
   calls OpenAI server-side. The key never reaches the browser.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite + Express backend in parallel (frontend :5173, API :3001) |
| `npm run dev:frontend` | Vite-only frontend on :5173 |
| `npm run dev:backend` | Express API server on :3001 (requires `.env.local`) |
| `npm run dev:vercel` | Vite + `api/chat.ts` via `vercel dev` on :3000 |
| `npm run build` | Type-check + production Vite build |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | TS type-check, no emit |

## Deployment to Vercel

1. Push code to GitHub (Vercel auto-deploys the `main` branch).
2. In **Vercel Dashboard → Project Settings → Environment Variables**, add:

   | Name | Value | Environments |
   | --- | --- | --- |
   | `OPENAI_API_KEY` | `sk-...` | Production, Preview, Development |

3. Redeploy — go to **Deployments → ··· → Redeploy**, or push a new commit.

Once the key is set, `/api/chat` is handled by the `api/chat.ts` serverless function and the key never reaches the browser.
