# Fertility App — Starter (Expo)

This is a starter React Native (Expo) project with core screens and a simple backend prediction prototype.

## What's included
- Expo React Native app (Home, Daily Check-in, Calendar, Dashboard).
- Simple Firebase placeholder wiring (you must add your Firebase config).
- Python prototype for fertility prediction `backend/predictor.py`.
- README with instructions to run locally and push to GitHub.

## How to run locally (macOS / Linux / Windows WSL)

Prerequisites:
- Node.js (16+), npm or yarn
- Expo CLI: `npm install -g expo-cli` (or use `npx expo`)
- For iOS: Xcode (macOS) or use Expo Go
- For Android: Android Studio emulator or Expo Go

1. Open terminal and install dependencies:
```bash
cd fertility_app_starter
npm install
```

2. Start Expo:
```bash
npm start
```

3. View the app:
- Use **Expo Go** (scan QR) on your physical device, or
- Run on emulator: `npm run ios` or `npm run android`.

## How to push to your GitHub repo (run locally)

```bash
cd fertility_app_starter
git init
git add .
git commit -m "Initial fertility app starter"
# create a repo on GitHub, then:
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```

## Firebase setup
- Create a Firebase project and enable Authentication (Email/Google) and Firestore.
- Replace `firebaseConfig` in `firebaseConfig.js` with your project's config.

## Backend prediction prototype
See `backend/predictor.py` — a simple conservative fertility window predictor.

## Notes
This starter is intentionally minimal and designed for extension. It includes placeholders and conservative logic, and is not medical software. Before publishing to stores, complete privacy, legal, and clinical review.

