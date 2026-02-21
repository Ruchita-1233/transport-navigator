const Contact = require('../models/Contact');
const { successResponse, errorResponse } = require('../utils/response');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { validateEmail } = require('../middleware/validationMiddleware');

/**
 * POST /api/contact
 */
const sendMessage = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;

  if (!validateEmail(email)) {
    return errorResponse(res, 'Invalid email address', 400);
  }

  const contact = new Contact({ name, email, message });
  await contact.save();
  return successResponse(res, contact, 'Message sent successfully!', 201);
});

/**
 * GET /api/contact
 */
const getMessages = asyncHandler(async (req, res) => {
  const messages = await Contact.find().sort({ createdAt: -1 }).lean();
  return successResponse(res, messages, 'Messages fetched successfully');
});

module.exports = { sendMessage, getMessages };
