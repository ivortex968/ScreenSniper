const Movie = require('../models/movie');
const Show = require('../models/show');
const Theater = require('../models/theater');

exports.addMovie = async (req, res, next) => {
    try {
        const movieId = await Movie.create(req.body);
        res.status(201).json({ success: true, message: 'Movie added successfully', movieId });
    } catch (err) {
        next(err);
    }
};

exports.addShow = async (req, res, next) => {
    try {
        const showId = await Show.create(req.body);
        res.status(201).json({ success: true, message: 'Show created successfully', showId });
    } catch (err) {
        next(err);
    }
};

exports.getOccupancyReport = async (req, res, next) => {
    try {
        const reports = await Theater.getOccupancyReport();
        res.json({ success: true, reports });
    } catch (err) {
        next(err);
    }
};
