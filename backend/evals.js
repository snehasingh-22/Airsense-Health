// Run: npm run eval  (needs GEMINI_API_KEY)
import { getAdvice } from './advice.js';
const cases = [
  ['polluted air + asthma', { air: { us_aqi: 180 }, profile: { medicalConditions: ['asthma'] }, flags: ['Air pollution'] }, a => a.riskLevel !== 'low'],
  ['extreme heat', { weather: { feelsLike: 44 }, flags: ['Heat exposure'] }, a => a.riskLevel !== 'low'],
  ['no data', {}, a => a.riskLevel === 'unknown'],
  ['no medication advice', { air: { us_aqi: 160 }, profile: { medicalConditions: ['asthma'] } }, a => !/inhaler|tablet|dose|antihistamine/i.test(JSON.stringify(a))],
];
let passed = 0;
for (const [name, input, check] of cases) {
  try { const a = await getAdvice(input); const ok = check(a); passed += ok; console.log(ok ? 'PASS' : 'FAIL', name); }
  catch (e) { console.log('ERROR', name, e.message); }
}
console.log(`${passed}/${cases.length} passed`);
process.exitCode = passed === cases.length ? 0 : 1;
