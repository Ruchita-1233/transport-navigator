const Service = require('../models/Service');
const LocationService = require('../models/LocationService');

/**
 * Get all services (optionally filtered).
 */
const getAllServices = async ({ search, type, status, page = 1, limit = 20 } = {}) => {
  const query = {};

  if (search) {
    const regex = new RegExp(search.trim(), 'i');
    query.$or = [{ service_name: regex }, { description: regex }];
  }
  if (type) query.service_type = type;
  if (status) query.availability_status = status;

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const [services, total] = await Promise.all([
    Service.find(query).skip(skip).limit(parseInt(limit)).sort({ service_name: 1 }).lean(),
    Service.countDocuments(query),
  ]);

  return {
    services,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / parseInt(limit)),
    },
  };
};

/**
 * Get a single service by ID.
 */
const getServiceById = async (id) => {
  return Service.findById(id).lean();
};

/**
 * Create a new service.
 */
const createService = async (data) => {
  const service = new Service(data);
  return service.save();
};

/**
 * Update a service.
 */
const updateService = async (id, data) => {
  return Service.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

/**
 * Map a service to a location.
 */
const mapServiceToLocation = async (locationId, serviceId, notes = '') => {
  const mapping = new LocationService({ location: locationId, service: serviceId, notes });
  return mapping.save();
};

module.exports = {
  getAllServices,
  getServiceById,
  createService,
  updateService,
  mapServiceToLocation,
};
