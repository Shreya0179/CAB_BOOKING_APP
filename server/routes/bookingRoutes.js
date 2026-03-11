const express = require('express');
const router = express.Router();
const { bookCab, getMyBookings } = require('../controllers/bookingController');
const auth = require('../middlewares/auth');

// @route   POST api/bookings
// @desc    Book a cab
// @access  Private (Requires login)
router.post('/', auth, bookCab);

// @route   GET api/bookings/my
// @desc    Get bookings of the logged-in user
// @access  Private (Requires login)
router.get('/my', auth, getMyBookings);

module.exports = router;
