const db = require('../config/database');

class Payment {
    static async create(paymentData) {
        const { id, bookingId, method, amount, breakdown, status } = paymentData;
        await db.runAsync(
            'INSERT INTO Payments (id, bookingId, method, amount, breakdown, status) VALUES (?, ?, ?, ?, ?, ?)',
            [id, bookingId, method, amount, JSON.stringify(breakdown), status]
        );
        return id;
    }

    static async findById(id) {
        const payment = await db.getAsync('SELECT * FROM Payments WHERE id = ?', [id]);
        if (payment) {
            payment.breakdown = JSON.parse(payment.breakdown);
        }
        return payment;
    }

    static async updateStatus(id, status) {
        return await db.runAsync('UPDATE Payments SET status = ?, paymentDate = CURRENT_TIMESTAMP WHERE id = ?', [status, id]);
    }
}

module.exports = Payment;
