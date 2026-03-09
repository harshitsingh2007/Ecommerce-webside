const { slugify } = require('./utils/slugify');

const DEFAULT_SEED = [
  {
    name: 'Mechanical Keyboard',
    description: 'Compact 75% tactile wireless mechanical keyboard.',
    price: 79.99,
    category: 'Electronics',
    stock: 14,
  },
  {
    name: 'USB-C Hub 7-in-1',
    description: 'Aluminum multiport adapter with HDMI and PD pass-through.',
    price: 34.5,
    category: 'Accessories',
    stock: 25,
  },
  {
    name: 'Ergonomic Desk Mat',
    description: 'Stitched water-resistant desk pad for keyboard and mouse.',
    price: 19.99,
    category: 'Workspace',
    stock: 4,
  },
];

class ProductStore {
  constructor(seedItems = DEFAULT_SEED) {
    this.nextId = 1;
    this.products = seedItems.map((item) => this.buildRecord(item));
  }

  buildRecord(fields) {
    const id = String(this.nextId++);
    const now = new Date().toISOString();
    return {
      _id: id,
      slug: `${slugify(fields.name)}-${id}`,
      name: fields.name,
      description: fields.description,
      price: Number(fields.price),
      category: fields.category,
      stock: Number(fields.stock),
      createdAt: now,
      updatedAt: now,
    };
  }

  list({ category, q } = {}) {
    let result = [...this.products];
    if (category && category !== 'All') {
      const cat = String(category).trim().toLowerCase();
      result = result.filter((p) => p.category.toLowerCase() === cat);
    }
    if (q && String(q).trim()) {
      const term = String(q).trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term),
      );
    }
    return result;
  }

  findById(id) {
    return this.products.find((p) => p._id === String(id)) || null;
  }

  create(fields) {
    const created = this.buildRecord(fields);
    this.products.push(created);
    return created;
  }

  update(id, updates) {
    const target = this.findById(id);
    if (!target) return null;
    Object.assign(target, updates);
    if (updates.name !== undefined) {
      target.slug = `${slugify(target.name)}-${target._id}`;
    }
    target.updatedAt = new Date().toISOString();
    return target;
  }

  adjustStock(id, delta) {
    const target = this.findById(id);
    if (!target) return { status: 'missing' };
    const nextStock = target.stock + Number(delta);
    if (!Number.isInteger(nextStock) || nextStock < 0) {
      return { status: 'invalid' };
    }
    target.stock = nextStock;
    target.updatedAt = new Date().toISOString();
    return { status: 'ok', product: target };
  }

  remove(id) {
    const idx = this.products.findIndex((p) => p._id === String(id));
    if (idx === -1) return false;
    this.products.splice(idx, 1);
    return true;
  }

  getStats() {
    const totalProducts = this.products.length;
    const totalUnits = this.products.reduce((sum, p) => sum + p.stock, 0);
    const lowStockCount = this.products.filter((p) => p.stock <= 5).length;
    return { totalProducts, totalUnits, lowStockCount };
  }
}

module.exports = { ProductStore, DEFAULT_SEED };
