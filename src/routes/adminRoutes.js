const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const auth = require('../middleware/auth'); // Should add admin check later

router.post('/movies', adminController.addMovie);
router.post('/shows', adminController.addShow);
router.get('/reports/occupancy', adminController.getOccupancyReport);

module.exports = router;
