const City = require('../models/city');

exports.getCities = async (req, res, next) => {
    try {
        const cities = await City.findAll();
        res.json({
            success: true,
            cities
        });
    } catch (err) {
        next(err);
    }
};
