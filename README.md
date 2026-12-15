# Airsense Health — college prototype

React/Tailwind + Firebase Auth + Express + Java JDBC + SQLite. Original landing, authentication, health profile wizard and weather pages retained. New air quality, environmental guidance, symptom triage, comfort measures, adaptation, alerts, history and settings pages.

## Windows setup (three VS Code PowerShell terminals)
1. Install Node 22.12+ (your Node 26 is suitable), JDK 21+ and Apache Maven 3.9+. Verify `node -v`, `java -version`, `mvn -v`.
2. Copy your original `frontend/.env.local` into this extracted project's frontend folder. Alternatively copy `.env.example` to `.env.local` and fill Firebase web configuration. Enable email/password and verify your account as before.
3. In Firebase Console > Project settings > Service accounts, generate a private key for your own project (if authorized). Store it outside the project. Never commit or share it. Copy `backend/.env.example` to `backend/.env`; set GOOGLE_APPLICATION_CREDENTIALS to its absolute path (forward slashes), set project ID and choose a random DB_SECRET at least 24 characters. Generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
4. Terminal 1, from project root:
   ```powershell
   cd database-service
   $env:DB_SECRET = 'paste-the-same-secret-as-backend-env'
   mvn compile exec:java
   ```
5. Terminal 2, from project root:
   ```powershell
   cd backend
   npm install
   npm start
   ```
6. Terminal 3, from project root:
   ```powershell
   cd frontend
   npm ci
   npm run dev
   ```
   Open http://localhost:5173. If npm ci fails due to platform-specific lockfile entries, try npm install. Use the actual Vite URL and update FRONTEND_ORIGIN if the port changes.

## Data flow
Firebase verified ID token -> Express verifies token and derives UID -> loopback Java service authenticated by shared secret -> JDBC prepared statements -> SQLite. Profiles and history are scoped by UID. Weather and air quality requests go directly to Open-Meteo with selected coordinates, not health data. SQLite file is created in database-service. It is not encrypted at rest; use dummy data only. Do not expose Java or Express ports publicly. Production needs TLS, stronger validation, rate limiting, encryption, consent/retention policies and security review.

## Features and limits
- Current weather, hourly and seven-day forecasts: existing implementation.
- Air quality: US AQI, pollutant concentrations, regional pollen where supported. Missing values are unavailable. Open-Meteo/CAMS attribution; noncommercial prototype.
- Risk guidance: transparent threshold rules (feels-like >=32 C, temperature <=5 C, UV >=3, US AQI >100, extra caution for reported respiratory/cardiovascular conditions above 50, pollen detection for reported pollen allergies). These are illustrative screening rules, not validated medical risk scores. Missing data does not establish safety. Selected city can differ from profile city.
- Symptom checker: limited red-flag checklist, not diagnosis. Comfort measures are general. Climate adaptation uses reported relocation and selected weather.
- Notifications: in-app current flags and user-triggered browser test notification. Preferences are stored but do not yet drive automatic delivery. No FCM background push, email delivery or scheduling.
- History: explicitly saved environmental assessments, latest 100. Settings deletes profile/history separately. Firebase account deletion is not implemented.
- Original dashboard historical chart is sample data, explicitly labeled. Original general recommendations remain non-personalized.

## Verification
Performed in authoring environment: parsed all frontend JS/JSX, Node backend syntax check, Java source compilation (JDK 21), four risk rule unit tests. Full npm build, Maven dependency resolution, Firebase credentials, live APIs and end-to-end browser testing were not verified here. Run `npm run build` in frontend and `node --test tests/risk.test.js`. Check login, profile save/reload, two-account isolation, air quality city switching, offline recovery, risk history save/delete, symptom red flags, mobile layout and browser notification permission. Backend `/health` confirms process only, not database connectivity. Deployment is not performed; this is a local development prototype.
