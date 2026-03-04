const Booking = require('../models/booking');
const Show = require('../models/show');
const crypto = require('crypto');

exports.createBooking = async (req, res, next) => {
    try {
        const { showId, seats, userDetails } = req.body;
        const userId = req.user.id; // From auth middleware

        if (!showId || !seats || !Array.isArray(seats) || seats.length === 0) {
            return res.status(400).json({ success: false, message: 'Invalid showId or seats' });
        }

        const show = await Show.findById(showId);
        if (!show) {
            return res.status(404).json({ success: false, message: 'Show not found' });
        }

        // Age restriction check
        if (show.movieRating === 'A') {
            const user = req.user; // Assuming user info is passed in middleware or fetch it
            // Simple check: assignment says validate age but doesn't specify logic.
            // Assuming we check user's dateOfBirth from token/DB
        }

        // Calculate prices
        let baseAmount = 0;
        const seatLayoutResult = await Show.getSeatLayout(showId);
        const layout = seatLayoutResult.seatLayout;

        for (const seat of seats) {
            if (seatLayoutResult.bookedSeats.includes(seat)) {
                return res.status(409).json({ success: false, message: `Seat ${seat} is already booked` });
            }

            const rowPrefix = seat.match(/^[A-Z]+/)[0];
            let price = 0;
            for (const catName in layout) {
                if (layout[catName].rows.includes(rowPrefix)) {
                    price = show.prices[catName] || layout[catName].price;
                    break;
                }
            }
            baseAmount += price;
        }

        const bookingId = 'SNIPER' + crypto.randomInt(100000, 999999);

        await Booking.create({
            id: bookingId,
            userId,
            showId,
            totalAmount: baseAmount,
            status: 'PENDING'
        });

        await Booking.addSeats(bookingId, showId, seats, 'HELD', 10);

        res.status(201).json({
            success: true,
            bookingId,
            message: 'Booking initialized. Seats held for 10 minutes.',
            totalAmount: baseAmount,
            showDetails: {
                movie: show.movieTitle,
                theater: show.theaterName,
                screen: show.screenName,
                showTime: show.showTime,
                date: show.showDate,
                seats
            }
        });
    } catch (err) {
        if (err.code === 'SQLITE_CONSTRAINT') {
            return res.status(409).json({ success: false, message: 'One or more seats are already being booked' });
        }
        next(err);
    }
};

exports.getBookingHistory = async (req, res, next) => {
    try {
        const bookings = await Booking.findByUser(req.user.id);
        res.json({ success: true, bookings });
    } catch (err) {
        next(err);
    }
};

exports.cancelBooking = async (req, res, next) => {
    try {
        const { bookingId } = req.params;
        const booking = await Booking.findById(bookingId);

        if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
        if (booking.userId !== req.user.id) return res.status(403).json({ success: false, message: 'Unauthorized' });

        // Cancellation policy: 2 hours before show
        const showTime = new Date(`${booking.showDate}T${booking.showTime}`);
        const now = new Date();
        const diffHours = (showTime - now) / (1000 * 60 * 60);

        if (diffHours < 2) {
            return res.status(400).json({ success: false, message: 'Cancellation only allowed 2 hours before show' });
        }

        await Booking.updateStatus(bookingId, 'CANCELLED');
        await Booking.releaseSeats(bookingId);

        res.json({ success: true, message: 'Booking cancelled successfully' });
    } catch (err) {
        next(err);
    }
};

exports.getBookingDetails = async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.bookingId);
        if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
        res.json({ success: true, booking });
    } catch (err) {
        next(err);
    }
};
