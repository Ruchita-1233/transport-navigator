const express = require('express');
const router = express.Router();
const {
  getServices,
  getServiceById,
  createService,
  updateService,
  mapServiceToLocation,
} = require('../controllers/serviceController');
const { validateFields } = require('../middleware/validationMiddleware');
const { strictRateLimiter } = require('../middleware/rateLimiter');

// GET /api/services?search=bus&type=bus&status=active
router.get('/', getServices);

// GET /api/services/:id
router.get('/:id', getServiceById);

// POST /api/services
router.post(
  '/',
  strictRateLimiter,
  validateFields(['service_name', 'service_type']),
  createService
);

// PUT /api/services/:id
router.put('/:id', strictRateLimiter, updateService);

// POST /api/services/map
router.post('/map', strictRateLimiter, mapServiceToLocation);

module.exports = router;
