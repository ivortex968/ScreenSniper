const express = require('express');
const router = express.Router();
const fnbController = require('../controllers/fnbController');
const auth = require('../middleware/auth');

router.get('/menu', fnbController.getMenu);
router.post('/order', auth, fnbController.addOrder);

module.exports = router;
