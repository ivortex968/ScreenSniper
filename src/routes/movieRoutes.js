const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');

router.get('/', movieController.getAllMovies);
router.get('/upcoming', movieController.getUpcomingMovies);
router.get('/:id', movieController.getMovieDetails);

module.exports = router;
