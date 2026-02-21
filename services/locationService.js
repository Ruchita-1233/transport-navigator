const Location = require('../models/Location');
const LocationService = require('../models/LocationService');

/**
 * Build a case-insensitive partial-match query for a search term
 * against name, city, and state fields.
 */
const buildSearchQuery = (search) => {
  if (!search || !search.trim()) return { isActive: true };

  const term = search.trim();
  const regex = new RegExp(term, 'i');

  return {
    isActive: true,
    $or: [{ name: regex }, { city: regex }, { state: regex }, { description: regex }],
  };
};

/**
 * Get all locations (optionally filtered by search).
 */
const getAllLocations = async ({ search, city, state, page = 1, limit = 20 } = {}) => {
  const query = buildSearchQuery(search);

  if (city) query.city = new RegExp(city.trim(), 'i');
  if (state) query.state = new RegExp(state.trim(), 'i');

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const [locations, total] = await Promise.all([
    Location.find(query).skip(skip).limit(parseInt(limit)).sort({ name: 1 }).lean(),
    Location.countDocuments(query),
  ]);

  return {
    locations,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / parseInt(limit)),
    },
  };
};

/**
 * Get a single location by ID.
 */
const getLocationById = async (id) => {
  return Location.findById(id).lean();
};

/**
 * Get all services for a location, found by city/name (supports partial match).
 */
const getServicesByLocation = async (locationParam) => {
  if (!locationParam || !locationParam.trim()) {
    return { location: null, services: [] };
  }

  const term = locationParam.trim();
  const regex = new RegExp(term, 'i');

  // Find best-matching location
  const location = await Location.findOne({
    isActive: true,
    $or: [{ name: regex }, { city: regex }],
  }).lean();

  if (!location) return { location: null, services: [] };

  // Fetch mappings and populate service details
  const mappings = await LocationService.find({ location: location._id })
    .populate('service')
    .lean();

  const services = mappings
    .filter((m) => m.service) // guard against orphaned refs
    .map((m) => ({
      ...m.service,
      mapping_notes: m.notes,
    }));

  return { location, services };
};

/**
 * Create a new location.
 */
const createLocation = async (data) => {
  const location = new Location(data);
  return location.save();
};

/**
 * Update a location.
 */
const updateLocation = async (id, data) => {
  return Location.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

/**
 * Delete a location (soft delete).
 */
const deleteLocation = async (id) => {
  return Location.findByIdAndUpdate(id, { isActive: false }, { new: true });
};

module.exports = {
  getAllLocations,
  getLocationById,
  getServicesByLocation,
  createLocation,
  updateLocation,
  deleteLocation,
};
