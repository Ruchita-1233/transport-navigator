const express = require('express');
const router = express.Router();
const { sendMessage, getMessages } = require('../controllers/contactController');
const { validateFields } = require('../middleware/validationMiddleware');
const { strictRateLimiter } = require('../middleware/rateLimiter');

router.get('/', getMessages);
router.post('/', strictRateLimiter, validateFields(['name', 'email', 'message']), sendMessage);

module.exports = router;
