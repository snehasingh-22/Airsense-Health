
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/dashboard/Sidebar';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import { useWeather } from '../context/WeatherContext';
import { useAir } from '../context/AirContext';
import { useProfile } from '../context/ProfileContext';
import { healthApi } from '../services/healthApi';
import { assess } from '../utils/risk';
import CitySearch from '../components/weather/CitySearch';
import { formatLocationName } from '../services/geocodingService';

const panel =
  'rounded-2xl border border-gray-200 bg-white p-5 shadow-sm space-y-3';

const btn =
  'rounded-xl bg-emerald-700 px-4 py-2 text-white disabled:opacity-50';

// Environmental Risk Summary

export function RiskSummary() {
  const { currentWeather } = useWeather();
  const { data } = useAir();
  const { profile } = useProfile();

  const flags = assess(currentWeather, data, profile);

  return (
    <section className={panel}>
      <h2 className="text-xl font-bold">
        Environmental health guidance
      </h2>

      <p className="text-sm text-gray-500">
        Rule-based educational screening, not a medical prediction.
        {' '}
        {profile
          ? 'Saved profile factors included.'
          : 'No saved profile used.'}
        {' '}
        {!data || !currentWeather
          ? 'Some environmental data is missing.'
          : ''}
      </p>

      {flags.length ? (
        flags.map(f => (
          <p key={f} className="rounded-lg bg-amber-50 p-3">
            {f}
          </p>
        ))
      ) : (
        <p>
          No configured threshold triggered in available data.
          This does not establish safety.
        </p>
      )}

      <Link
        className="text-emerald-700 underline"
        to="/risk-analysis"
      >
        View assessment
      </Link>
    </section>
  );
}

// Gemini AI Advice

function AiAdvice() {
  const { currentWeather } = useWeather();
  const { data } = useAir();
  const { profile } = useProfile();

  const [advice, setAdvice] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const key = JSON.stringify([
    currentWeather,
    data,
    profile
  ]);

  async function ask() {
    setBusy(true);
    setError('');
    setAdvice(null);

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

    try {
      const safeProfile = {
        ageGroup: allowedAgeGroups.includes(profile?.ageGroup)
          ? profile.ageGroup
          : null,

        medicalConditions: Array.isArray(profile?.medicalConditions)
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

      const a = await healthApi('advice', 'POST', {
        weather: {
          temperature: currentWeather?.temperature,
          feelsLike: currentWeather?.feelsLike,
          humidity: currentWeather?.humidity,
          uvIndex: currentWeather?.uvIndex
        },

        air: {
          us_aqi: data?.us_aqi,
          pm2_5: data?.pm2_5,
          pm10: data?.pm10
        },

        profile: safeProfile,

        flags: assess(currentWeather, data, profile)
      });

      setAdvice({ ...a, key });

    } catch {
      setError(
        'AI advice is unavailable. Try again in a few seconds; the rule-based guidance still applies.'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className={panel}>
      <h2 className="text-xl font-bold">
        AI advice
      </h2>

      <p className="text-sm text-gray-500">
        Powered by Google Gemini. Sends selected weather,
        air quality, age group, listed conditions, allergies
        and environmental risk alerts to generate educational
        guidance. Not medical advice.
      </p>

      <p className="text-xs text-gray-500">
        Use sample health information only. Names, addresses
        and unrelated profile details are excluded from the
        selected profile fields.
      </p>

      <button
        className={btn}
        disabled={busy || (!currentWeather && !data)}
        onClick={ask}
      >
        {busy ? 'Getting advice…' : 'Get AI advice'}
      </button>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {advice?.key === key && (
        <div className="space-y-2">
          <p className="font-semibold capitalize">
            AI risk estimate: {advice.riskLevel}
          </p>

          <p>{advice.summary}</p>

          <ul className="list-disc pl-5">
            {advice.actions.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>

          <p className="text-xs text-gray-500">
            AI-generated educational guidance may be inaccurate.
            Follow official environmental warnings and professional
            medical advice.
          </p>
        </div>
      )}
    </section>
  );
}

// Health Modules

export function HealthModules({ kind }) {
  const [open, setOpen] = useState(false);

  const { selectedLocation, currentWeather } = useWeather();
  const air = useAir();
  const { profile, remove } = useProfile();

  const flags = assess(currentWeather, air.data, profile);

  const [message, setMessage] = useState('');
  const [history, setHistory] = useState([]);
  const [symptoms, setSymptoms] = useState([]);
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);

  const [permission, setPermission] = useState(
    typeof Notification === 'undefined'
      ? 'unsupported'
      : Notification.permission
  );

  const location = formatLocationName(selectedLocation);

  const titles = {
    air: 'Air Quality',
    risk: 'Risk Analysis',
    symptoms: 'Symptom Checker',
    remedies: 'Home Remedies',
    adaptation: 'Climate Adaptation',
    notifications: 'Notifications',
    history: 'Health History',
    settings: 'Settings'
  };

  const title = titles[kind];

  useEffect(() => {
    if (kind === 'history') {
      let active = true;

      healthApi('history')
        .then(v => {
          if (active) setHistory(v);
        })
        .catch(e => {
          if (active) setMessage(e.message);
        });

      return () => {
        active = false;
      };
    }
  }, [kind]);

  async function action(fn) {
    setBusy(true);
    setMessage('');

    try {
      await fn();
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }

  const red = [
    'Severe breathing difficulty',
    'Chest pain',
    'Confusion or fainting',
    'Swelling of tongue or throat'
  ];

  const mild = [
    'Mild headache',
    'Mild nasal irritation',
    'Mild thirst',
    'Mild cough'
  ];

  const urgent = symptoms.some(s => red.includes(s));

  return (
    <div className="min-h-screen bg-gray-50">

      <Sidebar
        isOpen={open}
        onClose={() => setOpen(false)}
      />

      <div className="min-w-0 lg:ml-72">

        <DashboardHeader
          title={title}
          onMenuClick={() => setOpen(true)}
        />

        <main className="mx-auto max-w-6xl space-y-6 p-5 sm:p-8">

          <h1 className="text-3xl font-bold">
            {title}
          </h1>

          {[
            'air',
            'risk',
            'adaptation',
            'notifications'
          ].includes(kind) && <CitySearch />}

          {/* Air Quality */}

          {kind === 'air' && (
            <section className={panel}>

              <h2 className="text-xl font-bold">
                {location}
              </h2>

              <button
                className={btn}
                onClick={air.refresh}
              >
                Refresh air quality
              </button>

              {air.loading ? (
                <p>Loading…</p>
              ) : air.error ? (
                <p role="alert">{air.error}</p>
              ) : (
                <>
                  <div className="grid gap-3 sm:grid-cols-3">

                    {[
                      ['US AQI', 'us_aqi', ''],
                      ['PM2.5', 'pm2_5', 'µg/m³'],
                      ['PM10', 'pm10', 'µg/m³'],
                      ['Ozone', 'ozone', 'µg/m³'],
                      ['NO₂', 'nitrogen_dioxide', 'µg/m³'],
                      ['SO₂', 'sulphur_dioxide', 'µg/m³'],
                      ['CO', 'carbon_monoxide', 'µg/m³']
                    ].map(([label, key, unit]) => (
                      <div
                        key={key}
                        className="rounded-xl bg-emerald-50 p-4"
                      >
                        <p>{label}</p>

                        <strong className="text-2xl">
                          {Number.isFinite(air.data?.[key])
                            ? `${air.data[key]} ${unit}`
                            : 'N/A'}
                        </strong>
                      </div>
                    ))}

                  </div>

                  <h3 className="font-bold">
                    Pollen (grains/m³)
                  </h3>

                  {Object.entries(
                    air.data?.pollen || {}
                  ).map(([k, v]) => (
                    <p key={k} className="capitalize">
                      {k}: {v ?? 'Unavailable'}
                    </p>
                  ))}

                  <p className="text-sm text-gray-500">
                    Open-Meteo / CAMS model estimates.
                    Pollen coverage is regional;
                    unavailable does not mean zero.
                  </p>
                </>
              )}

            </section>
          )}

          {/* Risk Analysis */}

          {kind === 'risk' && (
            <>
              <RiskSummary />

              <AiAdvice />

              <section className={panel}>

                <p>
                  Assessment location: {location}.
                  Profile location may differ;
                  selected city is used.
                </p>

                <button
                  disabled={
                    busy || (!currentWeather && !air.data)
                  }
                  className={btn}
                  onClick={() =>
                    action(async () => {
                      await healthApi(
                        'history',
                        'POST',
                        { location, flags }
                      );

                      setMessage('Assessment saved.');
                    })
                  }
                >
                  Save assessment to history
                </button>

              </section>
            </>
          )}

          {/* Symptom Checker */}

          {kind === 'symptoms' && (
            <section className={panel}>

              <p>
                Select symptoms. This tool cannot diagnose illness.
              </p>

              {[...red, ...mild].map(s => (
                <label key={s} className="flex gap-2">

                  <input
                    type="checkbox"
                    checked={symptoms.includes(s)}
                    onChange={e => {
                      setChecked(false);

                      setSymptoms(old =>
                        e.target.checked
                          ? [...old, s]
                          : old.filter(x => x !== s)
                      );
                    }}
                  />

                  {s}

                </label>
              ))}

              <button
                className={btn}
                disabled={!symptoms.length}
                onClick={() => setChecked(true)}
              >
                Check symptoms
              </button>

              {(urgent || checked) && (
                <div
                  role="alert"
                  className={
                    urgent
                      ? 'bg-red-100 p-4 rounded-xl'
                      : 'bg-amber-50 p-4 rounded-xl'
                  }
                >
                  {urgent
                    ? 'Seek emergency medical help now. Do not rely on this app or home remedies.'
                    : 'For mild symptoms, rest in a comfortable environment and seek medical advice if persistent, worsening, or concerning. This checklist cannot rule out serious illness.'}
                </div>
              )}

            </section>
          )}

          {/* Home Remedies */}

          {kind === 'remedies' && (
            <section className={panel}>

              <h2 className="font-bold">
                General comfort measures for mild symptoms
              </h2>

              <p>
                Heat discomfort: move to a cooler place,
                rest and sip water if safe for you.
              </p>

              <p>
                Mild nasal irritation: avoid smoke and dust;
                consider a commercially prepared saline nasal spray.
              </p>

              <p>
                Mild throat irritation: rest and drink
                fluids as tolerated.
              </p>

              <p className="bg-red-50 p-3">
                Severe breathing difficulty, chest pain,
                confusion or throat swelling require emergency help.
                Do not delay care. Follow any clinician-directed
                fluid restrictions.
              </p>

            </section>
          )}

          {/* Climate Adaptation */}

          {kind === 'adaptation' && (
            <section className={panel}>

              <p>
                Selected destination: {location}
              </p>

              <p>
                {profile?.recentlyRelocated === 'yes'
                  ? `Previous climate: ${profile.previousClimate || 'not specified'}.`
                  : 'Relocation information is optional in your health profile.'}
              </p>

              <p>
                Increase outdoor activity gradually after
                moving to a different climate. Check local
                forecasts and official warnings.
              </p>

              {flags.map(f => (
                <p
                  key={f}
                  className="bg-amber-50 p-3 rounded-lg"
                >
                  {f}
                </p>
              ))}

              <Link
                to="/health-profile"
                className="text-emerald-700 underline"
              >
                Update relocation information
              </Link>

            </section>
          )}

          {/* Notifications */}

          {kind === 'notifications' && (
            <section className={panel}>

              <h2 className="font-bold">
                Current in-app alerts
              </h2>

              <p>
                Alerts are evaluated while this page is open.
                No background, email or scheduled delivery
                is configured.
              </p>

              {flags.length ? (
                flags.map(f => (
                  <p
                    key={f}
                    className="bg-amber-50 p-3 rounded-lg"
                  >
                    {f}
                  </p>
                ))
              ) : (
                <p>
                  No configured threshold triggered
                  in available readings.
                </p>
              )}

              <p>
                Browser permission: {permission}
              </p>

              <button
                className={btn}
                disabled={permission === 'unsupported'}
                onClick={() =>
                  action(async () => {
                    const p =
                      await Notification.requestPermission();

                    setPermission(p);

                    if (p === 'granted') {
                      new Notification('Airsense Health', {
                        body: 'Test notification. Open the app to review environmental guidance.'
                      });
                    }
                  })
                }
              >
                Enable and test browser notification
              </button>

              <Link
                className="block text-emerald-700 underline"
                to="/health-profile"
              >
                Edit alert preferences
              </Link>

            </section>
          )}

          {/* Health History */}

          {kind === 'history' && (
            <section className={panel}>

              <p>
                Saved assessments (latest 100).
              </p>

              {history.length ? (
                history.map((h, i) => (
                  <div
                    key={i}
                    className="border-t pt-3"
                  >
                    <strong>{h.location}</strong>

                    <p>{h.at}</p>

                    {h.flags.map((f, j) => (
                      <p key={j}>{f}</p>
                    ))}

                  </div>
                ))
              ) : (
                <p>No assessments loaded.</p>
              )}

            </section>
          )}

          {/* Settings */}

          {kind === 'settings' && (
            <section className={panel}>

              <h2 className="font-bold">
                Data controls
              </h2>

              <p>
                Delete your saved health profile or
                assessment history.
                Your Firebase account remains active.
              </p>

              <button
                className={btn}
                disabled={busy}
                onClick={() => {
                  if (
                    window.confirm('Delete saved profile?')
                  ) {
                    action(async () => {
                      await remove();
                      setMessage('Profile deleted.');
                    });
                  }
                }}
              >
                Delete profile
              </button>

              <button
                className={btn + ' ml-2'}
                disabled={busy}
                onClick={() => {
                  if (
                    window.confirm('Delete assessment history?')
                  ) {
                    action(async () => {
                      await healthApi('history', 'DELETE');
                      setMessage('History deleted.');
                    });
                  }
                }}
              >
                Delete history
              </button>

            </section>
          )}

          {message && (
            <p
              role="status"
              className="rounded-xl bg-blue-50 p-4"
            >
              {message}
            </p>
          )}

          <p className="text-xs text-gray-500">
            Educational prototype. Use sample health information
            only. Not a substitute for medical advice.
          </p>

        </main>
      </div>
    </div>
  );
}
