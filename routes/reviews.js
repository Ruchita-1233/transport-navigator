const express = require('express');
const router = express.Router();
const { createReview, getReviews } = require('../controllers/reviewController');
const { validateFields } = require('../middleware/validationMiddleware');
const { strictRateLimiter } = require('../middleware/rateLimiter');

router.get('/', getReviews);
router.post('/', strictRateLimiter, validateFields(['name', 'message']), createReview);

module.exports = router;
