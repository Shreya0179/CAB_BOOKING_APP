const express = require('express');
const router = express.Router();
const { getCabs, seedCabs } = require('../controllers/carController');

// @route   GET api/cabs
// @desc    Get all cabs
// @access  Public
router.get('/', getCabs);

// @route   POST api/cabs/seed
// @desc    Seed initial cabs data
// @access  Public
router.post('/seed', seedCabs);

module.exports = router;
