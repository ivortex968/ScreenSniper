const db = require('../config/database');

class City {
    static async findAll() {
        const query = `
            SELECT c.*, (SELECT COUNT(*) FROM Theaters t WHERE t.cityId = c.id) as theaterCount
            FROM Cities c
        `;
        return await db.allAsync(query);
    }
}

module.exports = City;
