# AI-Powered Daily Time Tracking & Analytics Dashboard


**Live demo:** (add your deployed link)


## Overview
Simple single-page time-tracking app built with HTML/CSS/JS and Firebase (Auth + Firestore). Log activities in minutes for a date. When daily minutes reach up to 1440 minutes, press "Analyse" to view charts and breakdowns.


## Features
- Firebase Authentication (Email + Google)
- Add / edit / delete activities per date
- Daily validation (max 1440 minutes)
- Remaining minutes indicator
- Date-based dashboard with charts (Chart.js)
- Responsive UI with clean design
- Firestore security rules included
## Tech
- Frontend: HTML/CSS/Vanilla JS
- Charts: Chart.js (loaded via CDN)
- Backend: Firebase Authentication & Firestore
- Deployment: GitHub Pages via GitHub Action


## How to run locally
1. Clone repo
2. Install dependencies (none — uses CDN). If you want to use Node tooling, optional.
3. Create a Firebase project and enable Firestore + Authentication (Email & Google sign-in).
4. Copy your Firebase config into `src/app.js` replacing `FIREBASE_CONFIG` placeholder.
5. Optionally import `sample-data/sample_export.json` to Firestore for testing.
6. Serve `index.html` (you can use VSCode Live Server or any static server).
## Firebase setup notes
- Create Firestore database in test or production mode.
- Use the included `firebase.rules` as a starting point for security.


## Deployment
1. Add repo to GitHub.
2. Update `firebase.json` if using Firebase Hosting (optional).
3. Change the GitHub Action deploy workflow if needed. The provided workflow will publish the `main` branch to GitHub Pages.


## How AI was used
- UI color palette and sample copy were produced using an LLM.
- Generated helper functions and chart configs via AI.


## License
MIT