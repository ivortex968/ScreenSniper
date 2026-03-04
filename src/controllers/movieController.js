const Movie = require('../models/movie');

exports.getAllMovies = async (req, res, next) => {
    try {
        const { cityId } = req.query;
        const movies = await Movie.findAll({ cityId });
        res.json({
            success: true,
            movies
        });
    } catch (err) {
        next(err);
    }
};

exports.getMovieDetails = async (req, res, next) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({ success: false, message: 'Movie not found' });
        }
        res.json({
            success: true,
            movie
        });
    } catch (err) {
        next(err);
    }
};

exports.getUpcomingMovies = async (req, res, next) => {
    try {
        const movies = await Movie.findUpcoming();
        res.json({
            success: true,
            movies
        });
    } catch (err) {
        next(err);
    }
};
