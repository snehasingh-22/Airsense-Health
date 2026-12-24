// LLM advice: minimal context, structured output, output validation, safety guardrails.
const CONDITIONS = ['asthma','copd','respiratory','cardiovascular','diabetes','hypertension'];
const ALLERGIES = ['pollen','tree-pollen','dust','mold'];
const pick = (list, allowed) => Array.isArray(list) ? list.filter(x => allowed.includes(x)) : [];
const num = v => Number.isFinite(v) ? v : null;

// Context engineering: only health-relevant, whitelisted fields. No name, city or free text.
export function buildContext({ weather = {}, air = {}, profile = {}, flags = [] } = {}) {
  return {
    weather: { temperatureC: num(weather?.temperature), feelsLikeC: num(weather?.feelsLike), humidityPct: num(weather?.humidity), uvIndex: num(weather?.uvIndex) },
    air: { usAqi: num(air?.us_aqi), pm25: num(air?.pm2_5), pm10: num(air?.pm10) },
    profile: {
      ageGroup: /^[\w +<>-]{1,20}$/.test(profile?.ageGroup) ? profile.ageGroup : null,
      conditions: pick(profile?.medicalConditions, CONDITIONS),
      allergies: pick(profile?.allergies, ALLERGIES),
    },
    ruleFlags: Array.isArray(flags) ? flags.filter(f => typeof f === 'string').slice(0, 10).map(f => f.slice(0, 200)) : [],
  };
}

export const SYSTEM = `You give short environmental health guidance.
- Use only the JSON data provided. null means unknown; never guess it or call it safe.
- ruleFlags are verified threshold alerts; do not contradict them.
- Never diagnose or recommend medication.
- Give at most 3 practical actions, each tied to a data value.`;

const schema = { type: 'OBJECT', required: ['riskLevel','summary','actions'], properties: {
  riskLevel: { type: 'STRING', enum: ['low','moderate','high','unknown'] },
  summary: { type: 'STRING' },
  actions: { type: 'ARRAY', items: { type: 'STRING' } },
} };

export function validate(a, context) {
  if (!['low','moderate','high','unknown'].includes(a?.riskLevel) || typeof a.summary !== 'string' || !Array.isArray(a.actions) || a.actions.some(x => typeof x !== 'string')) throw Error('Bad model output');
  // Guardrail: the model cannot report low risk when a rule alert fired.
  const riskLevel = a.riskLevel === 'low' && context.ruleFlags.length ? 'moderate' : a.riskLevel;
  return { riskLevel, summary: a.summary.slice(0, 500), actions: a.actions.slice(0, 3) };
}

export async function getAdvice(input, { key = process.env.GEMINI_API_KEY, model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite', fetchFn = fetch } = {}) {
  if (!key) throw Error('GEMINI_API_KEY missing');
  const context = buildContext(input);
  const r = await fetchFn(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents: [{ role: 'user', parts: [{ text: JSON.stringify(context) }] }],
      generationConfig: { responseMimeType: 'application/json', responseSchema: schema },
    }),
    signal: AbortSignal.timeout(30000),
  });
  if (!r.ok) throw Error(`Gemini ${r.status}`);
  const data = await r.json();
  return validate(JSON.parse(data.candidates[0].content.parts.map(p => p.text || '').join('')), context);
}
