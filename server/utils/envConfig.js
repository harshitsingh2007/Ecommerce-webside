function readServerConfig(env = process.env) {
  const parsedPort = Number.parseInt(env.PORT, 10);
  return {
    port: Number.isInteger(parsedPort) && parsedPort > 0 ? parsedPort : 4000,
    nodeEnv: env.NODE_ENV || 'development',
    isTest: env.NODE_ENV === 'test',
  };
}

module.exports = { readServerConfig };
