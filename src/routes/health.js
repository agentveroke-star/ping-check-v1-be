const express = require('express');
const router = express.Router();
const { getHealth } = require('../controllers/healthController');

/**
 * @route GET /api/health
 * @description Returns service health status
 * @access Public
 */
router.get('/', getHealth);

module.exports = router;
