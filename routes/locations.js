const express = require('express');
const router = express.Router();
const {
  getLocations,
  getLocationById,
  getLocationServices,
  createLocation,
  updateLocation,
  deleteLocation,
} = require('../controllers/locationController');
const { validateFields } = require('../middleware/validationMiddleware');
const { strictRateLimiter } = require('../middleware/rateLimiter');

// GET /api/locations?search=Bangalore&city=Bangalore&page=1&limit=10
router.get('/', getLocations);

// GET /api/locations/:id
router.get('/:id([a-fA-F0-9]{24})', getLocationById);

// GET /api/locations/:location/services  (e.g. /api/locations/Bangalore/services)
router.get('/:location/services', getLocationServices);

// POST /api/locations
router.post(
  '/',
  strictRateLimiter,
  validateFields(['name', 'city', 'state']),
  createLocation
);

// PUT /api/locations/:id
router.put('/:id', strictRateLimiter, updateLocation);

// DELETE /api/locations/:id
router.delete('/:id', strictRateLimiter, deleteLocation);

module.exports = router;
