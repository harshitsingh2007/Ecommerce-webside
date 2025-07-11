
const addForm = document.getElementById('add-form');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const productsList = document.getElementById('products-list');


document.addEventListener('DOMContentLoaded', loadProducts);


async function loadProducts() {
  try {
    const response = await fetch('/api/products');
    const products = await response.json();
    displayProducts(products);
  } catch (err) {
    console.error('Error loading products:', err);
  }
}


addForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const product = {
    name: document.getElementById('name').value,
    description: document.getElementById('description').value,
    price: parseFloat(document.getElementById('price').value),
    category: document.getElementById('category').value,
    stock: parseInt(document.getElementById('stock').value)
  };

  try {
    const response = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    });
    const newProduct = await response.json();
    loadProducts();
    addForm.reset();
  } catch (err) {
    console.error('Error adding product:', err);
  }
});


searchBtn.addEventListener('click', async () => {
  const query = searchInput.value.trim();
  if (!query) return;

  try {
    const response = await fetch(`/api/products/search?q=${query}`);
    const products = await response.json();
    displayProducts(products);
  } catch (err) {
    console.error('Error searching products:', err);
  }
});


function displayProducts(products) {
  productsList.innerHTML = '';
  
  products.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    productCard.innerHTML = `
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p><strong>Price:</strong> $${product.price.toFixed(2)}</p>
      <p><strong>Category:</strong> ${product.category}</p>
      <p><strong>Stock:</strong> ${product.stock}</p>
      <div class="product-actions">
        <button onclick="editProduct('${product._id}')">Edit</button>
        <button class="delete-btn" onclick="deleteProduct('${product._id}')">Delete</button>
      </div>
    `;
    productsList.appendChild(productCard);
  });
}

async function editProduct(id) {
  const newName = prompt('Enter new name:');
  if (!newName) return;

  try {
    await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName })
    });
    loadProducts();
  } catch (err) {
    console.error('Error updating product:', err);
  }
}


async function deleteProduct(id) {
  if (!confirm('Are you sure you want to delete this product?')) return;
  
  try {
    await fetch(`/api/products/${id}`, { method: 'DELETE' });
    loadProducts();
  } catch (err) {
    console.error('Error deleting product:', err);
  }
}