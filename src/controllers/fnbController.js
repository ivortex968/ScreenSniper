const FnBItem = require('../models/fnbItem');

exports.getMenu = async (req, res, next) => {
    try {
        const categories = await FnBItem.getMenu();
        res.json({
            success: true,
            categories
        });
    } catch (err) {
        next(err);
    }
};

exports.addOrder = async (req, res, next) => {
    try {
        const { bookingId, items } = req.body;
        if (!bookingId || !items || !Array.isArray(items)) {
            return res.status(400).json({ success: false, message: 'Invalid bookingId or items' });
        }

        const totalFnb = await FnBItem.addOrder(bookingId, items);
        res.json({
            success: true,
            message: 'F&B added to booking',
            addedAmount: totalFnb
        });
    } catch (err) {
        next(err);
    }
};
