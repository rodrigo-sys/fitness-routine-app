<p align="center">
  <a href="#overview">Overview</a> •
  <a href="#demos">Demos</a> •
  <a href="#features">Features</a> •
  <a href="#installation">Installation</a> •
  <a href="#development--build">Development & Build</a>
</p>

---

# Fitness Routine App 🏋️

<div id="overview"></div>

## 📖 Overview

Fitness Routine App is an Expo and React Native app for building and running workout routines. It handles routine creation, step-by-step workout sessions with rest timers, and stores your data locally using AsyncStorage.

---

<div id="demos"></div>

## 🎥 Demos

<table>
  <tr>
    <td align="center"><b>View Routine</b></td>
    <td align="center"><b>Create Routine</b></td>
  </tr>
  <tr>
    <td>
      <video src="https://github.com/user-attachments/assets/38b6305a-e21a-40eb-b1d3-e7d62005d369" width="100%"></video>
    </td>
    <td>
      <video src="https://github.com/user-attachments/assets/ab811f4b-ceb6-4c77-9694-3cc47ace0cdb" width="100%"></video>
    </td>
  </tr>
</table>

---

<div id="features"></div>

## ✨ Features

- **Routine Management:** Add, edit, and organize workouts with sets, reps, and exercise durations.
- **Workout Sessions:** Follow workouts step-by-step using the session flow state machine (`src/utils/session_flow.ts`).
- **Timers:** Built-in rest intervals and auto-start timers for timed exercises.
- **Local Storage:** Saves routines in AsyncStorage (`src/utils/utils.ts`) with mock data fallback in development.
- **Multi-platform:** Runs on Android, iOS, and Web via Expo.

---

<div id="installation"></div>

## 📦 Installation

Clone the repo and install dependencies with [pnpm](https://pnpm.io/):

```bash
git clone https://github.com/rodrigo-sys/fitness-routine-app.git
cd fitness-routine-app
pnpm install
```

---

<div id="development--build"></div>

## 🔨 Development & Build

### Run locally

Start the Expo dev server:

```bash
pnpm start
```

Platform shortcuts:
- Android: `pnpm android`
- iOS: `pnpm ios`
- Web: `pnpm web`

### Check code

```bash
pnpm lint
pnpm exec tsc --noEmit
```

### Build with EAS

Configured in `eas.json`:

```bash
eas build -p android --profile preview
```
