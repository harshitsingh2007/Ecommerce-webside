const express = require('express');

function createHealthRouter(store) {
  const router = express.Router();

  router.get('/', (_req, res) => {
    res.status(200).json({
      status: 'ok',
      catalogCount: store ? store.list().length : 0,
    });
  });

  return router;
}

module.exports = { createHealthRouter };
