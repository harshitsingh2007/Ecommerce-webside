const COUPONS = {
  SAVE10: { type: 'percent', value: 10 },
  FLAT5: { type: 'flat', value: 5 },
};

function applyCoupon(subtotal, rawCode = '') {
  const cleanSubtotal = Math.max(0, Number(subtotal) || 0);
  const code = String(rawCode).trim().toUpperCase();
  const rule = COUPONS[code];

  if (!rule || cleanSubtotal === 0) {
    return { applied: false, code: '', discount: 0, finalSubtotal: cleanSubtotal };
  }

  const rawDiscount =
    rule.type === 'percent' ? (cleanSubtotal * rule.value) / 100 : rule.value;
  const discount = Math.min(cleanSubtotal, Math.round(rawDiscount * 100) / 100);

  return {
    applied: true,
    code,
    discount,
    finalSubtotal: Math.round((cleanSubtotal - discount) * 100) / 100,
  };
}

module.exports = { COUPONS, applyCoupon };
