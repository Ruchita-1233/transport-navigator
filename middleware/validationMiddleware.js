const { errorResponse } = require('../utils/response');

/**
 * Sanitize a string: trim and strip HTML tags.
 */
const sanitizeString = (str) => {
  if (typeof str !== 'string') return str;
  return str.trim().replace(/<[^>]*>/g, '');
};

/**
 * Recursively sanitize all string fields in an object.
 */
const sanitizeObject = (obj) => {
  if (typeof obj !== 'object' || obj === null) return obj;
  const clean = {};
  for (const key of Object.keys(obj)) {
    clean[key] =
      typeof obj[key] === 'string'
        ? sanitizeString(obj[key])
        : typeof obj[key] === 'object'
        ? sanitizeObject(obj[key])
        : obj[key];
  }
  return clean;
};

/**
 * Middleware: sanitize req.body and req.query.
 */
const sanitizeInputs = (req, _res, next) => {
  if (req.body) req.body = sanitizeObject(req.body);
  if (req.query) req.query = sanitizeObject(req.query);
  next();
};

/**
 * Validate required fields in req.body.
 * Usage: validateFields(['name', 'email'])
 */
const validateFields = (requiredFields) => (req, res, next) => {
  const missing = requiredFields.filter(
    (f) => !req.body[f] || String(req.body[f]).trim() === ''
  );
  if (missing.length > 0) {
    return errorResponse(res, `Missing required fields: ${missing.join(', ')}`, 400);
  }
  next();
};

/**
 * Validate email format.
 */
const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

module.exports = { sanitizeInputs, validateFields, validateEmail };
