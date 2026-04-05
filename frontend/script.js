/* global formatCurrency, summarizeInventory, filterProducts */
const addForm = document.getElementById('add-form');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const searchBtn = document.getElementById('search-btn');
const resetBtn = document.getElementById('reset-btn');
const productsList = document.getElementById('products-list');
const statusBanner = document.getElementById('status-banner');
const statSkus = document.getElementById('stat-skus');
const statUnits = document.getElementById('stat-units');
const statLow = document.getElementById('stat-low');

let cachedProducts = [];

function announce(message) {
  if (statusBanner) {
    statusBanner.textContent = message;
  }
}

function updateStats(products) {
  if (!statSkus || !statUnits || !statLow) return;
  const stats = summarizeInventory(products);
  statSkus.textContent = String(stats.totalProducts);
  statUnits.textContent = String(stats.totalUnits);
  statLow.textContent = String(stats.lowStockCount);
}

function syncCategoryOptions(products) {
  if (!categoryFilter) return;
  const current = categoryFilter.value || 'All';
  const categories = Array.from(new Set(products.map((p) => p.category))).sort();
  categoryFilter.innerHTML = '';

  const allOpt = document.createElement('option');
  allOpt.value = 'All';
  allOpt.textContent = 'All Categories';
  categoryFilter.appendChild(allOpt);

  for (const cat of categories) {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    categoryFilter.appendChild(opt);
  }
  categoryFilter.value = categories.includes(current) ? current : 'All';
}

function renderProducts(products) {
  if (!productsList) return;
  productsList.innerHTML = '';

  if (products.length === 0) {
    const empty = document.createElement('p');
    empty.textContent = 'No matching products found.';
    productsList.appendChild(empty);
    return;
  }

  for (const product of products) {
    const card = document.createElement('article');
    card.className = 'product-card';

    const title = document.createElement('h3');
    title.textContent = product.name;

    const desc = document.createElement('p');
    desc.textContent = product.description;

    const price = document.createElement('p');
    price.textContent = `Price: ${formatCurrency(product.price)}`;

    const category = document.createElement('p');
    category.textContent = `Category: ${product.category}`;

    const stock = document.createElement('p');
    stock.textContent = `Stock: ${product.stock}`;
    if (Number(product.stock) <= 5) {
      const badge = document.createElement('span');
      badge.className = 'low-stock';
      badge.textContent = ' Low Stock';
      stock.append(' ', badge);
    }

    const actions = document.createElement('div');
    actions.className = 'product-actions';

    const restockBtn = document.createElement('button');
    restockBtn.type = 'button';
    restockBtn.textContent = '+1 Stock';
    restockBtn.addEventListener('click', () => adjustStock(product._id, 1));

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteProduct(product._id));

    actions.append(restockBtn, deleteBtn);
    card.append(title, desc, price, category, stock, actions);
    productsList.appendChild(card);
  }
}

async function loadProducts() {
  try {
    const response = await fetch('/api/products');
    if (!response.ok) throw new Error('Failed to load products');
    const products = await response.json();
    cachedProducts = products;
    syncCategoryOptions(products);
    updateStats(products);
    renderProducts(
      filterProducts(products, searchInput?.value || '', categoryFilter?.value || 'All'),
    );
  } catch (err) {
    announce(err.message || 'Unable to fetch products.');
  }
}

async function adjustStock(id, delta) {
  try {
    const response = await fetch(`/api/products/${encodeURIComponent(id)}/stock`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ delta }),
    });
    if (!response.ok) throw new Error('Failed to update stock');
    await loadProducts();
    announce('Stock updated.');
  } catch (err) {
    announce(err.message);
  }
}

async function deleteProduct(id) {
  try {
    const response = await fetch(`/api/products/${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('Failed to delete product');
    await loadProducts();
    announce('Product removed.');
  } catch (err) {
    announce(err.message);
  }
}

addForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const payload = {
    name: document.getElementById('name')?.value || '',
    description: document.getElementById('description')?.value || '',
    price: Number(document.getElementById('price')?.value),
    category: document.getElementById('category')?.value || '',
    stock: Number(document.getElementById('stock')?.value),
  };

  try {
    const response = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = await response.json();
    if (!response.ok) {
      announce(body.message || 'Failed to add product.');
      return;
    }
    addForm.reset();
    await loadProducts();
    announce(`Added ${body.name}.`);
  } catch (err) {
    announce(err.message);
  }
});

searchBtn?.addEventListener('click', () => {
  renderProducts(
    filterProducts(cachedProducts, searchInput?.value || '', categoryFilter?.value || 'All'),
  );
});

categoryFilter?.addEventListener('change', () => {
  renderProducts(
    filterProducts(cachedProducts, searchInput?.value || '', categoryFilter.value),
  );
});

resetBtn?.addEventListener('click', () => {
  if (searchInput) searchInput.value = '';
  if (categoryFilter) categoryFilter.value = 'All';
  renderProducts(cachedProducts);
  announce('Filters cleared.');
});

document.addEventListener('DOMContentLoaded', loadProducts);
