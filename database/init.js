const fs = require('fs');
const path = require('path');
const db = require('../src/config/database.js');

const schemaPath = path.join(__dirname, 'schema.sql');
const seedsPath = path.join(__dirname, 'seeds.sql');

const schemaSql = fs.readFileSync(schemaPath, 'utf8');
const seedsSql = fs.readFileSync(seedsPath, 'utf8');

db.serialize(() => {
    console.log('Running schema...');
    db.exec(schemaSql, (err) => {
        if (err) {
            console.error('Error running schema:', err);
            return;
        }
        console.log('Schema created successfully.');

        console.log('Running seeds...');
        db.exec(seedsSql, (err) => {
            if (err) {
                console.error('Error running seeds:', err);
                return;
            }
            console.log('Seeds inserted successfully.');
            db.close();
        });
    });
});
