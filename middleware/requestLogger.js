const logger = require('../utils/logger');

const requestLogger = (req, _res, next) => {
  logger.info(`${req.method} ${req.originalUrl} — IP: ${req.ip}`);
  next();
};

module.exports = requestLogger;
