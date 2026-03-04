module.exports = (err, req, res, next) => {
    console.error('--- SERVER ERROR ---');
    console.error(err);
    console.error('-------------------');

    // SQLite constraint errors
    if (err.code === 'SQLITE_CONSTRAINT') {
        const message = err.message.includes('UNIQUE')
            ? 'A record with this information already exists'
            : 'Database constraint violation';
        return res.status(400).json({ success: false, message, detail: err.message });
    }

    res.status(500).json({
        success: false,
        message: 'Internal Server Error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
};
