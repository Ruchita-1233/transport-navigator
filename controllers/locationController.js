const locationService = require('../services/locationService');
const { successResponse, errorResponse } = require('../utils/response');
const { asyncHandler } = require('../middleware/errorMiddleware');

/**
 * GET /api/locations
 * Query params: search, city, state, page, limit
 */
const getLocations = asyncHandler(async (req, res) => {
  const { search, city, state, page, limit } = req.query;
  const result = await locationService.getAllLocations({ search, city, state, page, limit });
  return successResponse(res, result, 'Locations fetched successfully');
});

/**
 * GET /api/locations/:id
 */
const getLocationById = asyncHandler(async (req, res) => {
  const location = await locationService.getLocationById(req.params.id);
  if (!location) return errorResponse(res, 'Location not found', 404);
  return successResponse(res, location, 'Location fetched successfully');
});

/**
 * GET /api/locations/:location/services
 * :location can be a city name or partial match (e.g. "Bangalore")
 */
const getLocationServices = asyncHandler(async (req, res) => {
  const locationParam = req.params.location;
  const result = await locationService.getServicesByLocation(locationParam);

  if (!result.location) {
    return errorResponse(
      res,
      `No location found matching "${locationParam}". Please check the city or location name.`,
      404
    );
  }

  return successResponse(
    res,
    result,
    `Services for ${result.location.city} fetched successfully`
  );
});

/**
 * POST /api/locations
 */
const createLocation = asyncHandler(async (req, res) => {
  const location = await locationService.createLocation(req.body);
  return successResponse(res, location, 'Location created successfully', 201);
});

/**
 * PUT /api/locations/:id
 */
const updateLocation = asyncHandler(async (req, res) => {
  const location = await locationService.updateLocation(req.params.id, req.body);
  if (!location) return errorResponse(res, 'Location not found', 404);
  return successResponse(res, location, 'Location updated successfully');
});

/**
 * DELETE /api/locations/:id
 */
const deleteLocation = asyncHandler(async (req, res) => {
  const location = await locationService.deleteLocation(req.params.id);
  if (!location) return errorResponse(res, 'Location not found', 404);
  return successResponse(res, null, 'Location deleted successfully');
});

module.exports = {
  getLocations,
  getLocationById,
  getLocationServices,
  createLocation,
  updateLocation,
  deleteLocation,
};
