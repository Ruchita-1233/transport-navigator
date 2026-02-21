const express = require('express');
const router = express.Router();
const { createBooking, getBookings } = require('../controllers/bookingController');
const { validateFields } = require('../middleware/validationMiddleware');
const { strictRateLimiter } = require('../middleware/rateLimiter');

router.get('/', getBookings);
router.post('/', strictRateLimiter, validateFields(['name', 'email', 'date', 'message']), createBooking);

module.exports = router;
