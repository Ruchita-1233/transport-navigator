const Booking = require('../models/Booking');
const { successResponse, errorResponse } = require('../utils/response');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { validateEmail } = require('../middleware/validationMiddleware');

/**
 * POST /api/bookings
 */
const createBooking = asyncHandler(async (req, res) => {
  const { name, email, date, message } = req.body;

  if (!validateEmail(email)) {
    return errorResponse(res, 'Invalid email address', 400);
  }

  const booking = new Booking({ name, email, date, message });
  await booking.save();
  return successResponse(res, booking, 'Booking submitted successfully!', 201);
});

/**
 * GET /api/bookings
 */
const getBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find().sort({ createdAt: -1 }).lean();
  return successResponse(res, bookings, 'Bookings fetched successfully');
});

module.exports = { createBooking, getBookings };
