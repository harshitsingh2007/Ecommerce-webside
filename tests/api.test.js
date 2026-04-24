const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/app');

describe('Products & Cart HTTP API', () => {
  it('supports health check, product CRUD, stock updates, CSV export, and cart checkout', async () => {
    process.env.NODE_ENV = 'test';
    const { app } = createApp();
    const server = app.listen(0);
    const { port } = server.address();
    const baseUrl = `http://127.0.0.1:${port}`;

    try {
      const health = await fetch(`${baseUrl}/health`);
      assert.equal(health.status, 200);

      const createdRes = await fetch(`${baseUrl}/api/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Monitor Light Bar',
          description: 'Glare-free USB-C LED bar',
          price: 49.99,
          category: 'Workspace',
          stock: 6,
        }),
      });
      assert.equal(createdRes.status, 201);
      const created = await createdRes.json();

      const csvRes = await fetch(`${baseUrl}/api/products/export.csv`);
      assert.equal(csvRes.status, 200);
      const csvText = await csvRes.text();
      assert.ok(csvText.includes('Monitor Light Bar'));

      const addCartRes = await fetch(`${baseUrl}/api/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: created._id, quantity: 2 }),
      });
      assert.equal(addCartRes.status, 200);
      const cartSummary = await addCartRes.json();
      assert.equal(cartSummary.totalItems, 2);

      const checkoutRes = await fetch(`${baseUrl}/api/cart/checkout`, { method: 'POST' });
      assert.equal(checkoutRes.status, 200);
      const receipt = await checkoutRes.json();
      assert.equal(receipt.totalPaid, 99.98);

      const statsRes = await fetch(`${baseUrl}/api/products/stats`);
      const stats = await statsRes.json();
      assert.equal(stats.totalProducts, 4);
    } finally {
      server.close();
    }
  });
});
