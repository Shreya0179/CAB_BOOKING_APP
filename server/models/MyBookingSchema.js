const mongoose = require('mongoose');

const rideSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  cabId: { type: mongoose.Schema.Types.ObjectId, ref: 'Car' },
  pickupLocation: String,
  dropLocation: String,
  price: String,
  status: { type: String, default: 'Confirmed' },
  drivername: String,
  carname: String,
  cartype: String,
  bookeddate: {
    type: String,
    default: () => new Date().toLocaleDateString('hi-IN')
  }
});

const Mybookings = mongoose.model('Mybookings', rideSchema);

module.exports = Mybookings;