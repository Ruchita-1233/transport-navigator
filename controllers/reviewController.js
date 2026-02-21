const Review = require('../models/Review');
const { successResponse } = require('../utils/response');
const { asyncHandler } = require('../middleware/errorMiddleware');

/**
 * POST /api/reviews
 */
const createReview = asyncHandler(async (req, res) => {
  const { name, message } = req.body;
  const review = new Review({ name, message });
  await review.save();
  return successResponse(res, review, 'Review submitted successfully!', 201);
});

/**
 * GET /api/reviews
 */
const getReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find().sort({ createdAt: -1 }).lean();
  return successResponse(res, reviews, 'Reviews fetched successfully');
});

module.exports = { createReview, getReviews };
