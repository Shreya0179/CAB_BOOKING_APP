const Mybookings = require('../models/MyBookingSchema');

// @desc    Create new cab booking
// @route   POST /api/bookings
// @access  Private
const bookCab = async (req, res) => {
  try {
    const {
      pickupLocation,
      dropLocation,
      cabId,
      price,
      drivername,
      carname,
      cartype
    } = req.body;

    const booking = new Mybookings({
      userId: req.user.id,
      cabId,
      pickupLocation,
      dropLocation,
      price: price ? price.toString() : "",
      status: 'Confirmed',
      drivername,
      carname,
      cartype
    });

    const savedBooking = await booking.save();
    res.status(201).json(savedBooking);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get user bookings
// @route   GET /api/bookings/my
// @access  Private
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Mybookings.find({ userId: req.user.id }).sort({ bookeddate: -1 });
    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  bookCab,
  getMyBookings
};
