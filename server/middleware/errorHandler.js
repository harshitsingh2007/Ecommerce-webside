function notFoundHandler(req, res) {
  res.status(404).json({ message: `Not found: ${req.method} ${req.originalUrl}` });
}

function errorHandler(err, _req, res, _next) {
  const status = err && err.statusCode ? err.statusCode : 500;
  res.status(status).json({ message: (err && err.message) || 'Internal server error' });
}

module.exports = { notFoundHandler, errorHandler };
