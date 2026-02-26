function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function formatProductsCsv(products = []) {
  const header = ['id', 'name', 'category', 'price', 'stock'].join(',');
  const rows = products.map((p) =>
    [p._id, p.name, p.category, Number(p.price).toFixed(2), p.stock]
      .map(escapeCsvCell)
      .join(','),
  );
  return [header, ...rows].join('\n');
}

module.exports = { escapeCsvCell, formatProductsCsv };
