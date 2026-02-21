/**
 * Simple in-memory rate limiter.
 * For production, replace with express-rate-limit + Redis.
 */
const { errorResponse } = require('../utils/response');

const store = new Map();

const rateLimiter = (options = {}) => {
  const windowMs = options.windowMs || parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000; // 15 min
  const max = options.max || parseInt(process.env.RATE_LIMIT_MAX) || 100;

  return (req, res, next) => {
    const key = req.ip || 'unknown';
    const now = Date.now();

    if (!store.has(key)) {
      store.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    const record = store.get(key);

    if (now > record.resetAt) {
      store.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    record.count += 1;
    if (record.count > max) {
      res.setHeader('Retry-After', Math.ceil((record.resetAt - now) / 1000));
      return errorResponse(res, 'Too many requests. Please try again later.', 429);
    }

    next();
  };
};

// Stricter limiter for write operations
const strictRateLimiter = rateLimiter({ windowMs: 60000, max: 20 });

module.exports = { rateLimiter, strictRateLimiter };
