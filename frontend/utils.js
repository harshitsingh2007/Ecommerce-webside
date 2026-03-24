function formatCurrency(value) {
  const num = Number(value);
  return Number.isFinite(num) ? `$${num.toFixed(2)}` : '$0.00';
}

function summarizeInventory(products = []) {
  const totalProducts = products.length;
  const totalUnits = products.reduce((sum, p) => sum + (Number(p.stock) || 0), 0);
  const lowStockCount = products.filter((p) => (Number(p.stock) || 0) <= 5).length;
  return { totalProducts, totalUnits, lowStockCount };
}

function filterProducts(products = [], query = '', category = 'All') {
  const term = String(query).trim().toLowerCase();
  return products.filter((p) => {
    if (category !== 'All' && p.category !== category) return false;
    if (!term) return true;
    return (
      String(p.name).toLowerCase().includes(term) ||
      String(p.description).toLowerCase().includes(term)
    );
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { formatCurrency, summarizeInventory, filterProducts };
}
