const serviceService = require('../services/serviceService');
const { successResponse, errorResponse } = require('../utils/response');
const { asyncHandler } = require('../middleware/errorMiddleware');

/**
 * GET /api/services
 * Query params: search, type, status, page, limit
 */
const getServices = asyncHandler(async (req, res) => {
  const { search, type, status, page, limit } = req.query;
  const result = await serviceService.getAllServices({ search, type, status, page, limit });
  return successResponse(res, result, 'Services fetched successfully');
});

/**
 * GET /api/services/:id
 */
const getServiceById = asyncHandler(async (req, res) => {
  const service = await serviceService.getServiceById(req.params.id);
  if (!service) return errorResponse(res, 'Service not found', 404);
  return successResponse(res, service, 'Service fetched successfully');
});

/**
 * POST /api/services
 */
const createService = asyncHandler(async (req, res) => {
  const service = await serviceService.createService(req.body);
  return successResponse(res, service, 'Service created successfully', 201);
});

/**
 * PUT /api/services/:id
 */
const updateService = asyncHandler(async (req, res) => {
  const service = await serviceService.updateService(req.params.id, req.body);
  if (!service) return errorResponse(res, 'Service not found', 404);
  return successResponse(res, service, 'Service updated successfully');
});

/**
 * POST /api/services/map
 * Body: { locationId, serviceId, notes }
 */
const mapServiceToLocation = asyncHandler(async (req, res) => {
  const { locationId, serviceId, notes } = req.body;
  if (!locationId || !serviceId) {
    return errorResponse(res, 'locationId and serviceId are required', 400);
  }
  const mapping = await serviceService.mapServiceToLocation(locationId, serviceId, notes);
  return successResponse(res, mapping, 'Service mapped to location successfully', 201);
});

module.exports = {
  getServices,
  getServiceById,
  createService,
  updateService,
  mapServiceToLocation,
};
