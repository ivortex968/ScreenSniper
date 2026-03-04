const Payment = require('../models/payment');
const Booking = require('../models/booking');
const crypto = require('crypto');

exports.initiatePayment = async (req, res, next) => {
    try {
        const { bookingId, paymentMethod } = req.body;
        const booking = await Booking.findById(bookingId);

        if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

        // Calculate breakdown
        const convenienceFee = 50;
        const gst = Math.round(booking.totalAmount * 0.18);
        const total = booking.totalAmount + convenienceFee + gst;

        const transactionId = 'TXN' + crypto.randomInt(100000, 999999);

        const breakdown = {
            tickets: booking.totalAmount,
            fnb: 0, // Simplified for now, can fetch from FnBOrders if needed
            convenienceFee,
            gst,
            total
        };

        await Payment.create({
            id: transactionId,
            bookingId,
            method: paymentMethod || 'card',
            amount: total,
            breakdown,
            status: 'PENDING'
        });

        res.json({
            success: true,
            transactionId,
            amount: total,
            breakdown
        });
    } catch (err) {
        next(err);
    }
};

exports.confirmPayment = async (req, res, next) => {
    try {
        const { transactionId } = req.body;
        const payment = await Payment.findById(transactionId);

        if (!payment) return res.status(404).json({ success: false, message: 'Transaction not found' });

        await Payment.updateStatus(transactionId, 'SUCCESS');
        await Booking.updateStatus(payment.bookingId, 'CONFIRMED');
        await Booking.updateSeatStatus(payment.bookingId, 'BOOKED');

        res.json({
            success: true,
            message: 'Payment confirmed and booking finalized'
        });
    } catch (err) {
        next(err);
    }
};
