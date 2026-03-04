const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const auth = require('../middleware/auth');

// All booking routes require authentication
router.use(auth);

router.post('/create', bookingController.createBooking);
router.get('/', bookingController.getBookingHistory);
router.post('/:bookingId/cancel', bookingController.cancelBooking);

module.exports = router;
