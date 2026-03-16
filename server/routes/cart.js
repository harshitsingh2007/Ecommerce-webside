const express = require('express');

function createCartRouter(cartStore) {
  const router = express.Router();

  router.get('/', (_req, res) => {
    res.json(cartStore.getSummary());
  });

  router.post('/', (req, res) => {
    const { productId, quantity = 1 } = req.body || {};
    const outcome = cartStore.addItem(productId, quantity);
    if (outcome.error) {
      return res.status(outcome.status).json({ message: outcome.error });
    }
    return res.status(200).json(outcome.cart);
  });

  router.patch('/:productId', (req, res) => {
    const { quantity } = req.body || {};
    const outcome = cartStore.setQuantity(req.params.productId, quantity);
    if (outcome.error) {
      return res.status(outcome.status).json({ message: outcome.error });
    }
    return res.status(200).json(outcome.cart);
  });

  router.post('/checkout', (_req, res) => {
    const outcome = cartStore.checkout();
    if (outcome.error) {
      return res.status(outcome.status).json({ message: outcome.error });
    }
    return res.status(200).json(outcome.receipt);
  });

  return router;
}

module.exports = { createCartRouter };
