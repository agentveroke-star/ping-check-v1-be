const express = require('express');
const router = express.Router();
const { getPing } = require('../controllers/pingController');

/**
 * @route GET /api/ping
 * @description Returns service identification and timestamp
 * @access Public
 */
router.get('/', getPing);

module.exports = router;
