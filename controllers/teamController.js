const TeamMember = require('../models/TeamMember');
const { successResponse } = require('../utils/response');
const { asyncHandler } = require('../middleware/errorMiddleware');

/**
 * GET /api/team
 */
const getTeamMembers = asyncHandler(async (req, res) => {
  const members = await TeamMember.find().sort({ order: 1, name: 1 }).lean();
  return successResponse(res, members, 'Team members fetched successfully');
});

/**
 * POST /api/team
 */
const createTeamMember = asyncHandler(async (req, res) => {
  const member = new TeamMember(req.body);
  await member.save();
  return successResponse(res, member, 'Team member created successfully', 201);
});

module.exports = { getTeamMembers, createTeamMember };
