
import express from 'express';
import cors from 'cors';
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getAdvice } from './advice.js';
import { assess } from './risk.js';

const {
  DB_SECRET,
  DB_URL = 'http://127.0.0.1:8081',
  FIREBASE_PROJECT_ID,
  PORT = 3001,
  FRONTEND_ORIGIN = 'http://localhost:5173'
} = process.env;

if (!DB_SECRET || DB_SECRET.length < 24 || !FIREBASE_PROJECT_ID) {
  throw Error('Configure DB_SECRET and FIREBASE_PROJECT_ID');
}

initializeApp({
  credential: applicationDefault(),
  projectId: FIREBASE_PROJECT_ID
});

const app = express();

app.disable('x-powered-by');
app.use(cors({ origin: FRONTEND_ORIGIN }));
app.use(express.json({ limit: '32kb' }));

// Health check

app.get('/health', (_, res) => {
  res.json({ ok: true });
});

// Firebase authentication middleware

app.use('/api', async (req, res, next) => {
  try {
    const token = req.headers.authorization
      ?.match(/^Bearer (.+)$/)?.[1];

    if (!token) {
      return res.sendStatus(401);
    }

    const user = await getAuth().verifyIdToken(token, true);

    if (!user.email_verified) {
      return res.sendStatus(403);
    }

    req.uid = user.uid;
    next();

  } catch {
    return res.sendStatus(401);
  }
});

// Health profile fields

const fields = [
  'fullName',
  'ageGroup',
  'gender',
  'city',
  'state',
  'country',
  'recentlyRelocated',
  'previousCity',
  'previousClimate',
  'medicalConditions',
  'otherMedicalCondition',
  'allergies',
  'otherAllergy',
  'occupation',
  'outdoorExposure',
  'activityLevel',
  'exerciseEnvironment',
  'waterIntake',
  'smokeExposure',
  'alertTypes',
  'notificationFrequency',
  'deliveryMethods'
];

// Validate health profile

function cleanProfile(body) {
  if (
    !body ||
    typeof body !== 'object' ||
    Array.isArray(body)
  ) {
    throw Error();
  }

  const out = {};

  for (const k of fields) {
    const v = body[k];

    if (v === undefined) continue;

    if (
      [
        'medicalConditions',
        'allergies',
        'alertTypes',
        'deliveryMethods'
      ].includes(k)
    ) {
      if (
        !Array.isArray(v) ||
        v.length > 20 ||
        v.some(x => typeof x !== 'string' || x.length > 80)
      ) {
        throw Error();
      }
    } else if (
      typeof v !== 'string' ||
      v.length > 500
    ) {
      throw Error();
    }

    out[k] = v;
  }

  if (
    !out.fullName?.trim() ||
    !out.ageGroup ||
    !out.city?.trim() ||
    !out.country?.trim()
  ) {
    throw Error();
  }

  return out;
}

// Profile and history database routes

for (const resource of ['profile', 'history']) {
  for (const method of ['get', 'put', 'delete']) {

    if (resource === 'history' && method === 'put') {
      continue;
    }

    app[method]('/api/' + resource, async (req, res) => {
      try {
        let body;

        if (method === 'put') {
          try {
            body = cleanProfile(req.body);
          } catch {
            return res.status(400).json({
              error: 'Invalid profile'
            });
          }
        }

        const r = await fetch(
          `${DB_URL}/${resource}/${encodeURIComponent(req.uid)}`,
          {
            method: method.toUpperCase(),
            headers: {
              'X-DB-Secret': DB_SECRET,
              'Content-Type': 'application/json'
            },
            body: body ? JSON.stringify(body) : undefined,
            signal: AbortSignal.timeout(5000)
          }
        );

        if (!r.ok) {
          return res.status(503).json({
            error: 'Storage unavailable'
          });
        }

        res.type('json').send(await r.text());

      } catch {
        return res.status(503).json({
          error: 'Storage unavailable'
        });
      }
    });
  }
}

// Save assessment history

app.post('/api/history', async (req, res) => {
  const b = req.body;

  if (
    !b ||
    typeof b.location !== 'string' ||
    b.location.length > 300 ||
    !Array.isArray(b.flags) ||
    b.flags.length > 15 ||
    b.flags.some(
      x => typeof x !== 'string' || x.length > 200
    )
  ) {
    return res.status(400).json({
      error: 'Invalid assessment'
    });
  }

  try {
    const r = await fetch(
      `${DB_URL}/history/${encodeURIComponent(req.uid)}`,
      {
        method: 'POST',
        headers: {
          'X-DB-Secret': DB_SECRET,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          location: b.location,
          flags: b.flags,
          at: new Date().toISOString()
        }),
        signal: AbortSignal.timeout(5000)
      }
    );

    if (!r.ok) {
      throw Error();
    }

    res.type('json').send(await r.text());

  } catch {
    res.status(503).json({
      error: 'Storage unavailable'
    });
  }
});

// Gemini AI advice configuration

const lastAsk = new Map();

const allowedConditions = [
  'asthma',
  'copd',
  'respiratory',
  'cardiovascular',
  'diabetes',
  'hypertension'
];

const allowedAllergies = [
  'pollen',
  'tree-pollen',
  'dust',
  'mold'
];

const allowedAgeGroups = [
  'under-18',
  '18-24',
  '25-34',
  '35-44',
  '45-54',
  '55-64',
  '65-plus'
];

function safeNumber(value) {
  return Number.isFinite(value) ? value : null;
}

// Gemini AI advice endpoint

app.post('/api/advice', async (req, res) => {

  if (
    !req.body ||
    typeof req.body !== 'object' ||
    Array.isArray(req.body)
  ) {
    return res.status(400).json({
      error: 'Invalid advice request'
    });
  }

  // Prevent excessive requests

  const now = Date.now();

  for (const [uid, timestamp] of lastAsk) {
    if (now - timestamp >= 10000) {
      lastAsk.delete(uid);
    }
  }

  if (now - (lastAsk.get(req.uid) || 0) < 10000) {
    return res.status(429).json({
      error: 'Wait a few seconds'
    });
  }

  lastAsk.set(req.uid, now);

  try {
    const {
      weather,
      air,
      profile
    } = req.body;

    // Minimise environmental context

    const safeWeather = {
      temperature: safeNumber(weather?.temperature),
      feelsLike: safeNumber(weather?.feelsLike),
      humidity: safeNumber(weather?.humidity),
      uvIndex: safeNumber(weather?.uvIndex)
    };

    const safeAir = {
      us_aqi: safeNumber(air?.us_aqi),
      pm2_5: safeNumber(air?.pm2_5),
      pm10: safeNumber(air?.pm10)
    };

    // Minimise health profile context

    const safeProfile = {
      ageGroup: allowedAgeGroups.includes(profile?.ageGroup)
        ? profile.ageGroup
        : null,

      medicalConditions: Array.isArray(
        profile?.medicalConditions
      )
        ? profile.medicalConditions.filter(
            c => allowedConditions.includes(c)
          )
        : [],

      allergies: Array.isArray(profile?.allergies)
        ? profile.allergies.filter(
            a => allowedAllergies.includes(a)
          )
        : []
    };

    // Calculate risk flags on the backend.
    // Ignore arbitrary client-supplied flags.

    const flags = assess(
      safeWeather,
      safeAir,
      safeProfile
    );

    // Generate structured Gemini guidance

    const advice = await getAdvice({
      weather: safeWeather,
      air: safeAir,
      profile: safeProfile,
      flags
    });

    res.json(advice);

  } catch {
    console.error('AI advice generation failed');

    res.status(503).json({
      error: 'AI advice unavailable'
    });
  }
});

// Global error handler

app.use((err, req, res, next) => {
  res.status(400).json({
    error: 'Invalid request'
  });
});

// Start backend server

app.listen(PORT, '127.0.0.1', () => {
  console.log(`API on ${PORT}`);
});
