import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateEmi, validate } from '../src/emi.js';

const ok = { amount: '500000', rate: '8.5', tenure: '5', unit: 'years' };

test('standard loan', () => {
  const r = calculateEmi(500000, 8.5, 60);
  assert.equal(r.emi.toFixed(2), '10258.27');
  assert.equal(r.totalInterest.toFixed(2), '115495.94');
});
test('zero interest', () => assert.equal(calculateEmi(120000, 0, 12).emi, 10000));
test('valid input has no errors', () => assert.deepEqual(validate(ok), {}));
test('bad inputs give errors', () => {
  assert.ok(validate({ ...ok, amount: '' }).amount);
  assert.ok(validate({ ...ok, rate: '-1' }).rate);
  assert.ok(validate({ ...ok, tenure: '1.5' }).tenure);
});
