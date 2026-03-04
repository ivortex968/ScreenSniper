const Show = require('../models/show');

exports.getSeatLayout = async (req, res, next) => {
    try {
        const { showId } = req.params;
        const layout = await Show.getSeatLayout(showId);

        if (!layout) {
            return res.status(404).json({ success: false, message: 'Show not found' });
        }

        res.json({
            success: true,
            ...layout,
            blockedSeats: [] // Optional field for future implementation
        });
    } catch (err) {
        next(err);
    }
};
