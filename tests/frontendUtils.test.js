const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { filterProducts, formatCurrency, summarizeInventory } = require('../frontend/utils');

describe('frontend/utils', () => {
  it('formats currency strings and summarizes inventory counts', () => {
    assert.equal(formatCurrency(19.5), '$19.50');
    assert.equal(formatCurrency('bad'), '$0.00');

    const stats = summarizeInventory([
      { name: 'A', category: 'Tech', stock: 3 },
      { name: 'B', category: 'Home', stock: 12 },
    ]);
    assert.deepEqual(stats, { totalProducts: 2, totalUnits: 15, lowStockCount: 1 });
  });

  it('filters products by keyword and category', () => {
    const items = [
      { name: 'Desk Lamp', description: 'LED light', category: 'Workspace' },
      { name: 'USB Cable', description: 'Braided 2m', category: 'Accessories' },
    ];
    assert.equal(filterProducts(items, 'led', 'Workspace').length, 1);
    assert.equal(filterProducts(items, 'led', 'Accessories').length, 0);
  });
});
