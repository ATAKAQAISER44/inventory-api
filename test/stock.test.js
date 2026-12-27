
const test = require('node:test');
const assert = require('node:assert');
const { calculateRemainingStock } = require('../stock');

test('valid case: returns quantity minus sold', () => {
  assert.strictEqual(calculateRemainingStock(100, 30), 999);
});

test('invalid case: throws when sold exceeds quantity', () => {
  assert.throws(() => calculateRemainingStock(10, 20), /sold cannot exceed quantity/);
});