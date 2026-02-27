function roundCents(amount) {
  const num = Number(amount);
  return Number.isFinite(num) ? Math.round(num * 100) / 100 : 0;
}

function calculateTax(subtotal, taxRate = 0.08) {
  const cleanSubtotal = Math.max(0, roundCents(subtotal));
  const cleanRate = Math.max(0, Number(taxRate) || 0);
  return roundCents(cleanSubtotal * cleanRate);
}

module.exports = { roundCents, calculateTax };
