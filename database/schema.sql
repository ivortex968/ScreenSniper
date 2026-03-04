-- Users Table
CREATE TABLE IF NOT EXISTS Users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    mobile TEXT NOT NULL,
    dateOfBirth DATE NOT NULL,
    membershipDetails TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Cities Table
CREATE TABLE IF NOT EXISTS Cities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    state TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Theaters Table
CREATE TABLE IF NOT EXISTS Theaters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cityId INTEGER NOT NULL,
    name TEXT NOT NULL,
    address TEXT NOT NULL,
    facilities TEXT, -- JSON array of strings
    latitude REAL,
    longitude REAL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(cityId) REFERENCES Cities(id)
);

-- Screens Table
CREATE TABLE IF NOT EXISTS Screens (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    theaterId INTEGER NOT NULL,
    name TEXT NOT NULL,
    type TEXT NOT NULL, -- e.g., '2D', '3D', 'IMAX', '4DX'
    capacity INTEGER NOT NULL,
    soundSystem TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(theaterId) REFERENCES Theaters(id)
);

-- Movies Table
CREATE TABLE IF NOT EXISTS Movies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    synopsis TEXT,
    duration INTEGER NOT NULL, -- in minutes
    rating TEXT, -- U, UA, A
    genre TEXT, -- JSON array
    language TEXT, -- JSON array
    formats TEXT, -- JSON array
    releaseDate DATE,
    imdbRating REAL,
    cast TEXT, -- JSON array of objects
    crew TEXT, -- JSON object
    posterUrl TEXT,
    trailerUrl TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Shows Table
CREATE TABLE IF NOT EXISTS Shows (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    movieId INTEGER NOT NULL,
    screenId INTEGER NOT NULL,
    showDate DATE NOT NULL,
    showTime TIME NOT NULL,
    format TEXT NOT NULL,
    language TEXT NOT NULL,
    prices TEXT NOT NULL, -- JSON object mapping categories to prices (e.g., {"regular": 200, "premium": 300})
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(movieId) REFERENCES Movies(id),
    FOREIGN KEY(screenId) REFERENCES Screens(id)
);

-- SeatCategories Table
CREATE TABLE IF NOT EXISTS SeatCategories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    screenId INTEGER NOT NULL,
    name TEXT NOT NULL, -- 'regular', 'premium', 'recliner'
    rows TEXT NOT NULL, -- JSON array of strings, e.g., ["A", "B", "C"]
    seatsPerRow INTEGER NOT NULL,
    price REAL NOT NULL, -- Base price for the category (overridden by show prices)
    FOREIGN KEY(screenId) REFERENCES Screens(id)
);

-- Bookings Table
CREATE TABLE IF NOT EXISTS Bookings (
    id TEXT PRIMARY KEY, -- e.g., 'PVR123456'
    userId INTEGER NOT NULL,
    showId INTEGER NOT NULL,
    totalAmount REAL NOT NULL,
    status TEXT NOT NULL, -- 'PENDING', 'CONFIRMED', 'CANCELLED'
    bookingDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(userId) REFERENCES Users(id),
    FOREIGN KEY(showId) REFERENCES Shows(id)
);

-- BookedSeats Table
CREATE TABLE IF NOT EXISTS BookedSeats (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    bookingId TEXT NOT NULL,
    showId INTEGER NOT NULL,
    seatNumber TEXT NOT NULL,
    status TEXT NOT NULL, -- 'HELD', 'BOOKED'
    holdExpiration DATETIME, -- Valid until time for HELD seats
    FOREIGN KEY(bookingId) REFERENCES Bookings(id),
    FOREIGN KEY(showId) REFERENCES Shows(id),
    UNIQUE(showId, seatNumber)
);

-- Payments Table
CREATE TABLE IF NOT EXISTS Payments (
    id TEXT PRIMARY KEY, -- e.g., 'TXN789456'
    bookingId TEXT NOT NULL,
    method TEXT,
    amount REAL NOT NULL,
    breakdown TEXT, -- JSON string for tickets, F&B, fees, GST
    status TEXT NOT NULL, -- 'PENDING', 'SUCCESS', 'FAILED'
    paymentDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(bookingId) REFERENCES Bookings(id)
);

-- FnBItems Table
CREATE TABLE IF NOT EXISTS FnBItems (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT NOT NULL,
    name TEXT NOT NULL,
    size TEXT NOT NULL,
    price REAL NOT NULL,
    isVeg BOOLEAN NOT NULL DEFAULT 1,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- FnBOrders Table
CREATE TABLE IF NOT EXISTS FnBOrders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    bookingId TEXT NOT NULL,
    itemId INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    priceAtBooking REAL NOT NULL,
    FOREIGN KEY(bookingId) REFERENCES Bookings(id),
    FOREIGN KEY(itemId) REFERENCES FnBItems(id)
);
