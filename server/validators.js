function validateProductPayload(body = {}, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.name !== undefined) {
    if (typeof body.name !== 'string' || body.name.trim().length < 2) {
      errors.push('Product name must be at least 2 characters.');
    } else {
      data.name = body.name.trim();
    }
  }

  if (!partial || body.description !== undefined) {
    if (typeof body.description !== 'string' || body.description.trim().length === 0) {
      errors.push('Product description is required.');
    } else {
      data.description = body.description.trim();
    }
  }

  if (!partial || body.price !== undefined) {
    const price = Number(body.price);
    if (!Number.isFinite(price) || price <= 0) {
      errors.push('Product price must be greater than 0.');
    } else {
      data.price = Number(price.toFixed(2));
    }
  }

  if (!partial || body.category !== undefined) {
    if (typeof body.category !== 'string' || body.category.trim().length === 0) {
      errors.push('Product category is required.');
    } else {
      data.category = body.category.trim();
    }
  }

  if (!partial || body.stock !== undefined) {
    const stock = Number(body.stock);
    if (!Number.isInteger(stock) || stock < 0) {
      errors.push('Stock must be a non-negative integer.');
    } else {
      data.stock = stock;
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    data,
  };
}

module.exports = { validateProductPayload };
