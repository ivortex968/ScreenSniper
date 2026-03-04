const db = require('../config/database');

class Show {
    static async findByMovieAndCity(movieId, cityId, date) {
        let query = `
            SELECT 
                s.id as showId, s.showTime, s.format, s.language, s.prices,
                t.id as theaterId, t.name as theaterName,
                sc.name as screenName, sc.soundSystem, sc.capacity
            FROM Shows s
            JOIN Screens sc ON s.screenId = sc.id
            JOIN Theaters t ON sc.theaterId = t.id
            WHERE s.movieId = ? AND t.cityId = ?
        `;
        const params = [movieId, cityId];

        if (date) {
            query += ' AND s.showDate = ?';
            params.push(date);
        }

        const rows = await db.allAsync(query, params);

        // Group by theater
        const theaters = {};
        for (const row of rows) {
            if (!theaters[row.theaterId]) {
                theaters[row.theaterId] = {
                    theaterId: row.theaterId,
                    theaterName: row.theaterName,
                    shows: []
                };
            }

            // Get already booked seats count
            const bookedCount = await db.getAsync('SELECT COUNT(*) as count FROM BookedSeats WHERE showId = ? AND (status = "BOOKED" OR holdExpiration > CURRENT_TIMESTAMP)', [row.showId]);

            theaters[row.theaterId].shows.push({
                showId: row.showId,
                showTime: row.showTime,
                format: row.format,
                language: row.language,
                screenName: row.screenName,
                soundSystem: row.soundSystem,
                availableSeats: row.capacity - (bookedCount?.count || 0),
                totalSeats: row.capacity,
                prices: JSON.parse(row.prices)
            });
        }

        return Object.values(theaters);
    }

    static async findById(id) {
        const show = await db.getAsync(`
            SELECT s.*, m.title as movieTitle, m.rating as movieRating, sc.name as screenName, t.name as theaterName
            FROM Shows s
            JOIN Movies m ON s.movieId = m.id
            JOIN Screens sc ON s.screenId = sc.id
            JOIN Theaters t ON sc.theaterId = t.id
            WHERE s.id = ?
        `, [id]);

        if (show) {
            show.prices = JSON.parse(show.prices);
        }
        return show;
    }

    static async getSeatLayout(showId) {
        const show = await db.getAsync(`
            SELECT s.screenId, sc.name as screenName 
            FROM Shows s 
            JOIN Screens sc ON s.screenId = sc.id 
            WHERE s.id = ?
        `, [showId]);

        if (!show) return null;

        const categories = await db.allAsync('SELECT * FROM SeatCategories WHERE screenId = ?', [show.screenId]);

        const seatLayout = {};
        categories.forEach(cat => {
            seatLayout[cat.name] = {
                rows: JSON.parse(cat.rows),
                seatsPerRow: cat.seatsPerRow,
                price: cat.price
            };
        });

        const bookedSeats = await db.allAsync(
            'SELECT seatNumber FROM BookedSeats WHERE showId = ? AND (status = "BOOKED" OR holdExpiration > CURRENT_TIMESTAMP)',
            [showId]
        );

        return {
            screen: show.screenName,
            seatLayout,
            bookedSeats: bookedSeats.map(s => s.seatNumber)
        };
    }

    static async create(showData) {
        const { movieId, screenId, showDate, showTime, format, language, prices } = showData;
        const result = await db.runAsync(
            'INSERT INTO Shows (movieId, screenId, showDate, showTime, format, language, prices) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [movieId, screenId, showDate, showTime, format, language, JSON.stringify(prices)]
        );
        return result.lastID;
    }
}

module.exports = Show;
