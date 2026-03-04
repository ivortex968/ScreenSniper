const db = require('../config/database');

class Theater {
    static async findByCity(cityId, movieId = null) {
        let query = 'SELECT * FROM Theaters WHERE cityId = ?';
        const params = [cityId];

        if (movieId) {
            query = `
                SELECT DISTINCT t.* FROM Theaters t
                JOIN Screens sc ON t.id = sc.theaterId
                JOIN Shows s ON sc.id = s.screenId
                WHERE t.cityId = ? AND s.movieId = ?
            `;
            params.push(movieId);
        }

        const theaters = await db.allAsync(query, params);
        return theaters.map(t => ({
            ...t,
            facilities: JSON.parse(t.facilities || '[]')
        }));
    }

    static async getOccupancyReport() {
        const query = `
            SELECT 
                t.name as theaterName,
                m.title as movieTitle,
                s.showDate,
                s.showTime,
                sc.capacity,
                COUNT(bs.id) as bookedSeatsCount,
                ROUND((CAST(COUNT(bs.id) AS REAL) / sc.capacity) * 100, 2) as occupancyPercentage
            FROM Shows s
            JOIN Screens sc ON s.screenId = sc.id
            JOIN Theaters t ON sc.theaterId = t.id
            JOIN Movies m ON s.movieId = m.id
            LEFT JOIN BookedSeats bs ON s.id = bs.showId AND bs.status = 'BOOKED'
            GROUP BY s.id
        `;
        return await db.allAsync(query);
    }
}

module.exports = Theater;
