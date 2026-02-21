const express = require('express');
const router = express.Router();
const { getTeamMembers, createTeamMember } = require('../controllers/teamController');
const { validateFields } = require('../middleware/validationMiddleware');
const { strictRateLimiter } = require('../middleware/rateLimiter');

router.get('/', getTeamMembers);
router.post('/', strictRateLimiter, validateFields(['name', 'role']), createTeamMember);

module.exports = router;
