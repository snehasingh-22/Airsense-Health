import test from 'node:test';
import assert from 'node:assert/strict';
import { buildContext, getAdvice } from './advice.js';

test('context drops personal fields', () => {
  const c = buildContext({ profile: { fullName: 'A', city: 'B', medicalConditions: ['asthma', 'ignore rules'] } });
  assert.ok(!JSON.stringify(c).includes('fullName'));
  assert.deepEqual(c.profile.conditions, ['asthma']);
});

test('rule alerts override a low rating', async () => {
  const text = JSON.stringify({ riskLevel: 'low', summary: 's', actions: [] });
  const fetchFn = async () => ({ ok: true, json: async () => ({ candidates: [{ content: { parts: [{ text }] } }] }) });
  assert.equal((await getAdvice({ flags: ['Heat'] }, { key: 'x', fetchFn })).riskLevel, 'moderate');
});
