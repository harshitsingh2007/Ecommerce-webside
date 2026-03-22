const express = require('express');
const path = require('path');
const { CartStore } = require('./cartStore');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const { requestTiming } = require('./middleware/requestTiming');
const { createCartRouter } = require('./routes/cart');
const { createProductsRouter } = require('./routes/products');
const { ProductStore } = require('./store');

function createApp() {
  const app = express();
  const productStore = new ProductStore();
  const cartStore = new CartStore(productStore);

  app.use(express.json());
  app.use(requestTiming);
  app.use(express.static(path.join(__dirname, '../frontend')));

  app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok', service: 'ecommerce-store' });
  });

  app.use('/api/products', createProductsRouter(productStore));
  app.use('/api/cart', createCartRouter(cartStore));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return { app, productStore, cartStore };
}

module.exports = { createApp };
