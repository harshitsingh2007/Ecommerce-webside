const express = require('express');
const { formatProductsCsv } = require('../utils/csvExport');
const { validateProductPayload } = require('../validators');

function createProductsRouter(store) {
  const router = express.Router();

  router.get('/stats', (_req, res) => {
    res.json(store.getStats());
  });

  router.get('/export.csv', (_req, res) => {
    const csv = formatProductsCsv(store.list());
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="inventory.csv"');
    res.status(200).send(csv);
  });

  router.get('/search', (req, res) => {
    res.json(store.list({ q: req.query.q, category: req.query.category }));
  });

  router.get('/', (req, res) => {
    res.json(store.list({ q: req.query.q, category: req.query.category }));
  });

  router.post('/', (req, res) => {
    const validation = validateProductPayload(req.body, { partial: false });
    if (!validation.valid) {
      return res.status(400).json({ message: validation.errors[0], errors: validation.errors });
    }
    const created = store.create(validation.data);
    return res.status(201).json(created);
  });

  router.put('/:id', (req, res) => {
    const validation = validateProductPayload(req.body, { partial: true });
    if (!validation.valid) {
      return res.status(400).json({ message: validation.errors[0], errors: validation.errors });
    }
    const updated = store.update(req.params.id, validation.data);
    if (!updated) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.json(updated);
  });

  router.patch('/:id/stock', (req, res) => {
    const delta = Number(req.body && req.body.delta);
    if (!Number.isInteger(delta)) {
      return res.status(400).json({ message: 'Stock delta must be an integer.' });
    }
    const result = store.adjustStock(req.params.id, delta);
    if (result.status === 'missing') {
      return res.status(404).json({ message: 'Product not found' });
    }
    if (result.status === 'invalid') {
      return res.status(400).json({ message: 'Resulting stock cannot be negative.' });
    }
    return res.json(result.product);
  });

  router.delete('/:id', (req, res) => {
    if (!store.remove(req.params.id)) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.status(204).send();
  });

  return router;
}

module.exports = { createProductsRouter };
