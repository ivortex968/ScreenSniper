const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

let dbPath = path.resolve(__dirname, '../../database/cinema.sqlite');

// Vercel serverless workaround for read-only filesystem
if (process.env.VERCEL) {
    const tmpPath = '/tmp/cinema.sqlite';
    try {
        if (!fs.existsSync(tmpPath)) {
            // Copy the bundled database to the writable /tmp directory
            fs.copyFileSync(dbPath, tmpPath);
            console.log('Copied database to /tmp for Vercel deployment');
        }
    } catch (e) {
        console.error('Failed to copy database to /tmp:', e);
    }
    dbPath = tmpPath;
}

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database at:', dbPath);
    }
});

// Promise wrappers
db.runAsync = function (sql, params = []) {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function (err) {
            if (err) return reject(err);
            resolve(this);
        });
    });
};

db.allAsync = function (sql, params = []) {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => {
            if (err) return reject(err);
            resolve(rows);
        });
    });
};

db.getAsync = function (sql, params = []) {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => {
            if (err) return reject(err);
            resolve(row);
        });
    });
};

module.exports = db;
