class CartStore {
  constructor(productStore) {
    this.productStore = productStore;
    this.items = new Map();
  }

  getSummary() {
    const list = [];
    let subtotal = 0;

    for (const [productId, quantity] of this.items.entries()) {
      const product = this.productStore.findById(productId);
      if (!product) continue;
      const lineTotal = Number((product.price * quantity).toFixed(2));
      subtotal += lineTotal;
      list.push({
        productId,
        name: product.name,
        price: product.price,
        quantity,
        lineTotal,
      });
    }

    return {
      items: list,
      totalItems: list.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: Number(subtotal.toFixed(2)),
    };
  }

  addItem(productId, quantity = 1) {
    const qty = Number(quantity);
    if (!Number.isInteger(qty) || qty <= 0) {
      return { error: 'Quantity must be a positive integer.', status: 400 };
    }
    const product = this.productStore.findById(productId);
    if (!product) {
      return { error: 'Product not found.', status: 404 };
    }
    const nextQty = (this.items.get(String(productId)) || 0) + qty;
    if (nextQty > product.stock) {
      return { error: 'Requested quantity exceeds available stock.', status: 409 };
    }
    this.items.set(String(productId), nextQty);
    return { status: 200, cart: this.getSummary() };
  }

  setQuantity(productId, quantity) {
    const qty = Number(quantity);
    if (!Number.isInteger(qty) || qty < 0) {
      return { error: 'Quantity must be a non-negative integer.', status: 400 };
    }
    const key = String(productId);
    if (qty === 0) {
      this.items.delete(key);
      return { status: 200, cart: this.getSummary() };
    }
    const product = this.productStore.findById(key);
    if (!product) {
      return { error: 'Product not found.', status: 404 };
    }
    if (qty > product.stock) {
      return { error: 'Requested quantity exceeds available stock.', status: 409 };
    }
    this.items.set(key, qty);
    return { status: 200, cart: this.getSummary() };
  }

  checkout() {
    const summary = this.getSummary();
    if (summary.items.length === 0) {
      return { error: 'Cart is empty.', status: 400 };
    }

    for (const item of summary.items) {
      const product = this.productStore.findById(item.productId);
      if (!product || product.stock < item.quantity) {
        return { error: `Insufficient stock for ${item.name}.`, status: 409 };
      }
    }

    for (const item of summary.items) {
      this.productStore.adjustStock(item.productId, -item.quantity);
    }
    this.items.clear();
    return {
      status: 200,
      receipt: {
        purchasedItems: summary.items,
        totalPaid: summary.subtotal,
        completedAt: new Date().toISOString(),
      },
    };
  }
}

module.exports = { CartStore };
