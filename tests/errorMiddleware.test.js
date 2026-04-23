const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { readServerConfig } = require('../server/utils/envConfig');
const { errorHandler, notFoundHandler } = require('../server/middleware/errorHandler');

describe('envConfig and errorHandler', () => {
  it('reads PORT and NODE_ENV defaults cleanly', () => {
    assert.deepEqual(readServerConfig({}), { port: 4000, nodeEnv: 'development', isTest: false });
    assert.deepEqual(readServerConfig({ PORT: '8080', NODE_ENV: 'test' }), {
      port: 8080,
      nodeEnv: 'test',
      isTest: true,
    });
  });

  it('formats 404 and 500 JSON responses', () => {
    let statusCode = 0;
    let payload = null;
    const res = {
      status(code) {
        statusCode = code;
        return this;
      },
      json(body) {
        payload = body;
        return this;
      },
    };

    notFoundHandler({ method: 'GET', originalUrl: '/missing' }, res);
    assert.equal(statusCode, 404);
    assert.ok(payload.message.includes('/missing'));

    errorHandler({ statusCode: 422, message: 'Bad entity' }, {}, res, () => {});
    assert.equal(statusCode, 422);
    assert.equal(payload.message, 'Bad entity');
  });
});
