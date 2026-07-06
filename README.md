# Spartan Trainer (Web)

A mobile-first training companion for Spartan Super (10K, ~25 obstacles) prep. Built with
Next.js 14 (App Router) + TypeScript + Tailwind CSS + Supabase, deployed to Vercel, and designed
to be added to an iPhone home screen as a full-screen PWA.

## What's inside

- **Auth** — Supabase magic-link email sign-in. Sessions persist via cookies (refreshed in
  middleware) so you stay logged in on your phone.
- **Onboarding** — profile, equipment checklist, and either a guided 7-test Entrance Exam or a
  manual level pick (1–5).
- **Home** — greeting, race-day countdown, streak, this week's dots, today's scheduled workout,
  and a strength map summary.
- **Train** — your level's weekly track with expandable workout cards; "Mark Complete" logs the
  workout and applies its axis gains to your Strength Map.
- **Run** — a run timer (start/pause/save, with optional GPS distance tracking) plus manual
  distance/time entry, run history, PRs (mile/5K/10K/longest), and a distance/pace trend chart.
- **Fuel** — a Mifflin-St Jeor calorie target, food logging by meal with a calorie ring and protein
  subtotal, and three starter meal plans (`src/data/mealPlans.ts`).
- **Progress** — the Strength Map radar, a Race Readiness bar chart (white tick = where you should
  be today, dashed line = the race-ready threshold), and a brutally honest "Straight Talk" verdict
  based on recent training frequency and how many axes are behind pace.
- **Settings** — edit profile, change race date, retake the exam, export all your data as JSON,
  sign out.

Every table is scoped to the signed-in user with Postgres Row Level Security — see
`supabase/migrations/0001_init.sql`.

## Requirements

- Node.js 20+
- A free [Supabase](https://supabase.com) project
- A [Vercel](https://vercel.com) account for deployment (optional for local dev)

## Supabase setup

1. Create a new project at [supabase.com](https://supabase.com).
2. Go to **SQL Editor**, paste the contents of `supabase/migrations/0001_init.sql`, and run it.
   This creates all 6 tables (`profiles`, `strength_map`, `workout_logs`, `runs`, `foods`,
   `exam_results`) with Row Level Security policies scoping every row to `auth.uid()`.
3. Go to **Authentication → Providers** and make sure **Email** is enabled (it is by default).
4. Go to **Authentication → URL Configuration** and add your local dev URL
   (`http://localhost:3000/auth/callback`) and your production URL
   (`https://your-app.vercel.app/auth/callback`) to the redirect allow list.
5. Go to **Project Settings → API** and copy the **Project URL** and **anon public** key.

## Local development

Create `.env.local` in the project root:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

No quotes, no trailing spaces. Then:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`, sign up with your email, tap the magic link it sends you, and run
through onboarding.

Type-check with:

```bash
npm run typecheck
```

## Deploying to Vercel

**Option A — CLI:**

```bash
npx vercel
```

Follow the prompts, then add the two environment variables when asked (or afterward via
`vercel env add`).

**Option B — GitHub import:**

1. Push this repo to GitHub.
2. In the Vercel dashboard, **Add New Project** → import the repo.
3. Under **Environment Variables**, add `NEXT_PUBLIC_SUPABASE_URL` and
   `NEXT_PUBLIC_SUPABASE_ANON_KEY` with the same values as your `.env.local`.
4. Deploy. Once live, add the Vercel URL to Supabase's redirect allow list (see step 4 above).

## Adding it to your iPhone home screen

1. Open your deployed URL in Safari.
2. Tap the Share icon → **Add to Home Screen**.
3. Launch it from the home screen icon — it opens full-screen with no Safari chrome, a dark
   status bar, and safe-area-aware layout (the tab bar clears the home indicator).

## Editing training/nutrition content

Everything content-related is plain TypeScript data, not hardcoded into screens:

- `src/data/examConfig.ts` — the 7 Entrance Exam tests and their scoring brackets
- `src/data/tracks/level{1-5}.ts` — each level's weekly workout templates, schedule, and the
  Strength Map axis gains each workout applies on completion
- `src/data/mealPlans.ts` — meal plan templates (add your own following the existing shape)
- `src/data/levels.ts` — the 5 fitness level names/descriptions/colors
- `src/data/axes.ts` — Strength Map axis labels and descriptions

## Project structure

```
supabase/migrations/    schema + RLS policies
src/
  app/
    login/               magic-link sign-in
    auth/callback/       Supabase OAuth/magic-link callback route
    onboarding/          profile -> equipment -> exam or manual level pick
    exam/                7-test Entrance Exam + results/placement
    (app)/               authenticated shell: Home, Train, Run, Fuel, Progress, Settings
  components/            RadarChart, ReadinessBars, RunChart, CalorieRing, WorkoutCard, ui/...
  data/                  editable exam/training/nutrition content
  lib/                   supabase clients, scoring, placement, calorie, readiness, run stats, hooks
```
