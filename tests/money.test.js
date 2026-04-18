const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { calculateTax, roundCents } = require('../server/utils/money');

describe('money helpers', () => {
  it('rounds amounts to two decimal places and calculates tax', () => {
    assert.equal(roundCents(19.994), 19.99);
    assert.equal(roundCents('bad'), 0);
    assert.equal(calculateTax(100, 0.1), 10);
  });
});
