const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { validateProductPayload } = require('../server/validators');

describe('validateProductPayload', () => {
  it('validates and normalizes new product payloads', () => {
    const res = validateProductPayload({
      name: '  Wireless Mouse  ',
      description: '  Ergonomic optical mouse ',
      price: '29.995',
      category: ' Accessories ',
      stock: 12,
    });
    assert.equal(res.valid, true);
    assert.equal(res.data.name, 'Wireless Mouse');
    assert.equal(res.data.price, 30);
    assert.equal(res.data.stock, 12);
  });

  it('rejects invalid price, negative stock, or short names', () => {
    const invalid = validateProductPayload({
      name: 'A',
      description: '',
      price: -5,
      category: '',
      stock: -1,
    });
    assert.equal(invalid.valid, false);
    assert.equal(invalid.errors.length, 5);
  });
});
