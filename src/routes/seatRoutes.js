const express = require('express');
const router = express.Router();
const seatController = require('../controllers/seatController');

router.get('/:showId/seats', seatController.getSeatLayout);

module.exports = router;
