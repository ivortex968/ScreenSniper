const Show = require('../models/show');

exports.getShows = async (req, res, next) => {
    try {
        const { movieId, cityId, date } = req.query;
        if (!movieId || !cityId) {
            return res.status(400).json({ success: false, message: 'movieId and cityId are required' });
        }

        const shows = await Show.findByMovieAndCity(movieId, cityId, date);
        res.json({
            success: true,
            date: date || new Date().toISOString().split('T')[0],
            shows
        });
    } catch (err) {
        next(err);
    }
};
