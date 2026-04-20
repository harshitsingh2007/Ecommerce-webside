const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { applyCoupon } = require('../server/utils/discountCalculator');

describe('discountCalculator', () => {
  it('applies percentage and flat coupon codes safely', () => {
    assert.deepEqual(applyCoupon(80, 'save10'), {
      applied: true,
      code: 'SAVE10',
      discount: 8,
      finalSubtotal: 72,
    });

    assert.deepEqual(applyCoupon(3, 'FLAT5'), {
      applied: true,
      code: 'FLAT5',
      discount: 3,
      finalSubtotal: 0,
    });

    assert.equal(applyCoupon(50, 'INVALID').applied, false);
  });
});
