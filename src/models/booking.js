const db = require('../config/database');

class Booking {
    static async create(bookingData) {
        const { id, userId, showId, totalAmount, status } = bookingData;
        await db.runAsync(
            'INSERT INTO Bookings (id, userId, showId, totalAmount, status) VALUES (?, ?, ?, ?, ?)',
            [id, userId, showId, totalAmount, status]
        );
        return id;
    }

    static async findById(id) {
        const booking = await db.getAsync(`
            SELECT b.*, u.email as userEmail, u.mobile as userMobile,
                   m.title as movieTitle, t.name as theaterName, sc.name as screenName,
                   s.showDate, s.showTime
            FROM Bookings b
            JOIN Users u ON b.userId = u.id
            JOIN Shows s ON b.showId = s.id
            JOIN Movies m ON s.movieId = m.id
            JOIN Screens sc ON s.screenId = sc.id
            JOIN Theaters t ON sc.theaterId = t.id
            WHERE b.id = ?
        `, [id]);

        if (booking) {
            const seats = await db.allAsync('SELECT seatNumber FROM BookedSeats WHERE bookingId = ?', [id]);
            booking.seats = seats.map(s => s.seatNumber);
        }
        return booking;
    }

    static async findByUser(userId) {
        const query = `
            SELECT b.*, m.title as movieTitle, t.name as theaterName, s.showDate, s.showTime
            FROM Bookings b
            JOIN Shows s ON b.showId = s.id
            JOIN Movies m ON s.movieId = m.id
            JOIN Screens sc ON s.screenId = sc.id
            JOIN Theaters t ON sc.theaterId = t.id
            WHERE b.userId = ?
            ORDER BY b.bookingDate DESC
        `;
        const bookings = await db.allAsync(query, [userId]);

        for (const booking of bookings) {
            const seats = await db.allAsync('SELECT seatNumber FROM BookedSeats WHERE bookingId = ?', [booking.id]);
            booking.seats = seats.map(s => s.seatNumber);
        }

        return bookings;
    }

    static async updateStatus(id, status) {
        return await db.runAsync('UPDATE Bookings SET status = ? WHERE id = ?', [status, id]);
    }

    static async addSeats(bookingId, showId, seats, status = 'HELD', holdMinutes = 10) {
        const holdExpiration = new Date(Date.now() + holdMinutes * 60000).toISOString();
        for (const seat of seats) {
            await db.runAsync(
                'INSERT INTO BookedSeats (bookingId, showId, seatNumber, status, holdExpiration) VALUES (?, ?, ?, ?, ?)',
                [bookingId, showId, seat, status, holdExpiration]
            );
        }
    }

    static async updateSeatStatus(bookingId, status) {
        return await db.runAsync('UPDATE BookedSeats SET status = ?, holdExpiration = NULL WHERE bookingId = ?', [status, bookingId]);
    }

    static async releaseSeats(bookingId) {
        return await db.runAsync('DELETE FROM BookedSeats WHERE bookingId = ?', [bookingId]);
    }
}

module.exports = Booking;
