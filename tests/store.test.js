const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { ProductStore } = require('../server/store');

describe('ProductStore', () => {
  it('creates, searches, updates stock, and removes products', () => {
    const store = new ProductStore();
    assert.equal(store.list().length, 3);

    const created = store.create({
      name: 'Laptop Stand',
      description: 'Foldable aluminum riser',
      price: 42,
      category: 'Workspace',
      stock: 10,
    });
    assert.ok(created.slug.startsWith('laptop-stand-'));

    const found = store.list({ q: 'riser', category: 'Workspace' });
    assert.equal(found.length, 1);

    const stockRes = store.adjustStock(created._id, -3);
    assert.equal(stockRes.status, 'ok');
    assert.equal(stockRes.product.stock, 7);

    assert.equal(store.adjustStock(created._id, -20).status, 'invalid');
    assert.equal(store.remove(created._id), true);
  });
});
