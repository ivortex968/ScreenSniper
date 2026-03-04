const db = require('../config/database');

class Movie {
    static async findAll(filters = {}) {
        let query = 'SELECT * FROM Movies WHERE 1=1';
        const params = [];

        if (filters.cityId) {
            query = `
                SELECT DISTINCT m.* FROM Movies m
                JOIN Shows s ON m.id = s.movieId
                JOIN Screens sc ON s.screenId = sc.id
                JOIN Theaters t ON sc.theaterId = t.id
                WHERE t.cityId = ?
            `;
            params.push(filters.cityId);
        }

        const movies = await db.allAsync(query, params);
        return movies.map(m => ({
            ...m,
            genre: JSON.parse(m.genre || '[]'),
            language: JSON.parse(m.language || '[]'),
            formats: JSON.parse(m.formats || '[]')
        }));
    }

    static async findById(id) {
        const movie = await db.getAsync('SELECT * FROM Movies WHERE id = ?', [id]);
        if (movie) {
            movie.genre = JSON.parse(movie.genre || '[]');
            movie.language = JSON.parse(movie.language || '[]');
            movie.formats = JSON.parse(movie.formats || '[]');
            movie.cast = JSON.parse(movie.cast || '[]');
            movie.crew = JSON.parse(movie.crew || '{}');
        }
        return movie;
    }

    static async findUpcoming() {
        // Simple logic: releaseDate > today
        const today = new Date().toISOString().split('T')[0];
        const movies = await db.allAsync('SELECT * FROM Movies WHERE releaseDate > ?', [today]);
        return movies.map(m => ({
            ...m,
            genre: JSON.parse(m.genre || '[]'),
            language: JSON.parse(m.language || '[]'),
            formats: JSON.parse(m.formats || '[]')
        }));
    }

    static async create(movieData) {
        const { title, synopsis, duration, rating, genre, language, formats, releaseDate, imdbRating, cast, crew, posterUrl, trailerUrl } = movieData;
        const result = await db.runAsync(
            `INSERT INTO Movies (title, synopsis, duration, rating, genre, language, formats, releaseDate, imdbRating, cast, crew, posterUrl, trailerUrl) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [title, synopsis, duration, rating, JSON.stringify(genre), JSON.stringify(language), JSON.stringify(formats), releaseDate, imdbRating, JSON.stringify(cast), JSON.stringify(crew), posterUrl, trailerUrl]
        );
        return result.lastID;
    }
}

module.exports = Movie;
