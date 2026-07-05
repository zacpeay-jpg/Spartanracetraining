# Spartan Trainer

A mud-and-iron training companion for Spartan Super (10K, ~25 obstacles) prep. Built with Expo
(React Native) + TypeScript + expo-router. Fully offline — all data lives on-device in
AsyncStorage, no backend and no account required.

## What's inside

- **Onboarding** — profile, equipment checklist, and either a manual level pick or a guided
  7-test Entrance Exam that places you into one of 5 fitness levels.
- **Train** — a phased weekly program per level (`src/data/workouts/level1.ts` … `level5.ts`) with
  a step-by-step workout player (rest timers, set logging, equipment substitutions, and
  rep/duration progression week over week).
- **Run** — GPS run tracking (`expo-location`) with pause/resume, a manual-entry fallback, run
  history, and auto-detected PRs (fastest mile / 5K / 10K, longest run).
- **Fuel** — Mifflin-St Jeor calorie target, quick-add food logging with a common-foods list and
  recent foods, and editable meal plan templates (`src/data/mealPlans.ts`).
- **Progress** — the Strength Map: a 6-axis radar chart (Endurance, Speed, Strength, Grip, Power,
  Carry) scored from your Entrance Exam plus the last 30 days of logged workouts and runs, with a
  race-ready outline and a 30-day-ago ghost polygon.

## Requirements

- Node.js 20+
- An [Expo](https://expo.dev) account (free) for EAS builds
- An Apple Developer account ($99/yr) for TestFlight distribution
- The **Expo Go** app on your phone for instant local testing (no Apple account needed for this part)

## Local development (Expo Go)

```bash
npm install
npx expo start
```

Scan the QR code with the Expo Go app (iOS) or your camera app. The whole app — onboarding, the
exam, workouts, run tracking, fuel logging, and the Strength Map — runs in Expo Go with no native
build required. GPS run tracking will prompt for location permission on first use.

## Type-checking

```bash
npm run typecheck
```

## Building for TestFlight with EAS

1. Install the EAS CLI and log in:

   ```bash
   npm install -g eas-cli
   eas login
   ```

2. Link this project to an Expo project (one-time; writes `extra.eas.projectId` into `app.json`):

   ```bash
   eas init
   ```

3. Build the production iOS binary (runs in Expo's cloud — no Xcode required):

   ```bash
   npm run build:ios:production
   ```

   This uses the `production` profile in `eas.json`. The first run will prompt you to let EAS
   generate/manage your iOS distribution certificate and provisioning profile (recommended) — say
   yes unless you already manage your own credentials.

4. Submit the finished build to TestFlight:

   ```bash
   npm run submit:ios
   ```

   Fill in your real Apple ID, App Store Connect app ID, and Apple Team ID when prompted (or edit
   the placeholders in `eas.json` under `submit.production.ios` ahead of time). Once submitted,
   the build shows up in App Store Connect → TestFlight within a few minutes, and your testers can
   install it through the TestFlight app.

5. For a quicker internal build (no App Store Connect submission, install via a direct link):

   ```bash
   npm run build:ios:preview
   ```

### App identity

- Bundle identifier: `com.zachpeay.spartantrainer`
- App name: **Spartan Trainer**
- Icons/splash: placeholder assets in `assets/` (generated to match the app's dark/rugged theme —
  swap them for real artwork any time by replacing the PNGs and re-running a build)

## Editing training/nutrition content

Everything content-related is plain TypeScript data, not hardcoded into screens:

- `src/data/exercises.ts` — exercise library (descriptions, equipment, substitutions)
- `src/data/workouts/level{1-5}.ts` — weekly templates and schedule per fitness level
- `src/data/examConfig.ts` — Entrance Exam tests and scoring brackets
- `src/data/mealPlans.ts` — meal plan templates (add your own following the existing shape)
- `src/data/commonFoods.ts` — quick-add food list

## Project structure

```
app/                  expo-router routes (screens)
  onboarding/          profile → equipment → level pick
  exam/                Entrance Exam flow + results
  (tabs)/              Home, Train, Run, Fuel, Progress
  settings.tsx
src/
  components/          shared UI + feature components (RadarChart, WorkoutPlayer, ...)
  data/                editable training/nutrition/exam content
  lib/                 scoring, placement, calorie math, progression, run stats, storage
  store/               zustand stores (persisted to AsyncStorage)
  theme/               colors, type scale, spacing
```
