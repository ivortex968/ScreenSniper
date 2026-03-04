const Theater = require('../models/theater');

exports.getTheaters = async (req, res, next) => {
    try {
        const { cityId, movieId } = req.query;

        if (!cityId) {
            return res.status(400).json({ success: false, message: 'cityId is required' });
        }

        const theaters = await Theater.findByCity(cityId, movieId);
        res.json({
            success: true,
            theaters
        });
    } catch (err) {
        next(err);
    }
};
