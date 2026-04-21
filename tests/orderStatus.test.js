const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { canTransitionOrder } = require('../server/utils/orderStatus');

describe('orderStatus', () => {
  it('permits valid state transitions and blocks invalid jumps', () => {
    assert.equal(canTransitionOrder('pending', 'paid'), true);
    assert.equal(canTransitionOrder('paid', 'packed'), true);
    assert.equal(canTransitionOrder('pending', 'delivered'), false);
    assert.equal(canTransitionOrder('cancelled', 'paid'), false);
  });
});
