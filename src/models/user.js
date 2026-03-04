const db = require('../config/database');

class User {
    static async findById(id) {
        return await db.getAsync('SELECT * FROM Users WHERE id = ?', [id]);
    }

    static async findByEmail(email) {
        return await db.getAsync('SELECT * FROM Users WHERE email = ?', [email]);
    }

    static async create(userData) {
        const { name, email, password, mobile, dateOfBirth } = userData;
        const result = await db.runAsync(
            'INSERT INTO Users (name, email, password, mobile, dateOfBirth) VALUES (?, ?, ?, ?, ?)',
            [name, email, password, mobile, dateOfBirth]
        );
        return result.lastID;
    }
}

module.exports = User;
