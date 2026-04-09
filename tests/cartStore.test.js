const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { CartStore } = require('../server/cartStore');
const { ProductStore } = require('../server/store');

describe('CartStore', () => {
  it('enforces stock limits and decrements stock on checkout', () => {
    const products = new ProductStore([
      { name: 'Mouse', description: 'USB', price: 20, category: 'Tech', stock: 3 },
    ]);
    const cart = new CartStore(products);

    assert.equal(cart.addItem('1', 4).status, 409);
    assert.equal(cart.addItem('1', 2).status, 200);
    assert.equal(cart.setQuantity('1', 1).cart.totalItems, 1);

    const checkout = cart.checkout();
    assert.equal(checkout.status, 200);
    assert.equal(checkout.receipt.totalPaid, 20);
    assert.equal(products.findById('1').stock, 2);
  });

  it('rejects checkout when cart is empty', () => {
    const products = new ProductStore();
    const cart = new CartStore(products);
    assert.equal(cart.checkout().status, 400);
  });
});
