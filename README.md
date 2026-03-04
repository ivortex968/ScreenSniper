# ScreenSniper - Cinema Booking Platform API

ScreenSniper is a robust backend API for a cinema booking platform, built with Node.js, Express, and SQLite.

## Project Structure (Strict MVC)
```
cinema-booking-backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── movieController.js
│   │   ├── theaterController.js
│   │   ├── showController.js
│   │   ├── bookingController.js
│   │   ├── seatController.js
│   │   ├── fnbController.js
│   │   ├── paymentController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── validation.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── user.js
│   │   ├── movie.js
│   │   ├── theater.js
│   │   ├── show.js
│   │   ├── booking.js
│   │   ├── city.js
│   │   ├── fnbItem.js
│   │   └── payment.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── movieRoutes.js
│   │   ├── theaterRoutes.js
│   │   ├── showRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── fnbRoutes.js
│   │   ├── paymentRoutes.js
│   │   ├── seatRoutes.js
│   │   └── adminRoutes.js
│   └── app.js
├── database/
│   ├── schema.sql
│   ├── seeds.sql
│   ├── init.js
│   └── cinema.sqlite
├── .env
├── package.json
└── README.md
```

## Setup Instructions

1.  **Install Dependencies:**
    ```bash
    npm install
    ```
2.  **Initialize Database:**
    ```bash
    npm run seed
    ```
3.  **Start the Server:**
    ```bash
    npm run dev
    ```

## Core API Endpoints

### Auth
- `POST /api/auth/register` - Create new user
- `POST /api/auth/login` - Get JWT token

### Catalog
- `GET /api/cities` - List cities
- `GET /api/movies` - List movies (supports `?cityId=X`)
- `GET /api/movies/:id` - Movie details
- `GET /api/theaters?cityId=X` - List theaters

### Shows & Seats
- `GET /api/shows?movieId=X&cityId=Y` - Get showtimes
- `GET /api/shows/:showId/seats` - Get seat layout and availability

### Bookings & Payments
- `POST /api/bookings/create` - Hold seats and initiate booking
- `POST /api/payments/initiate` - Get payment breakdown (incl. GST & Fees)
- `POST /api/payments/confirm` - Finalize booking

### Admin (Bonus)
- `POST /api/admin/movies` - Add new movie
- `POST /api/admin/shows` - Schedule new show
- `GET /api/admin/reports/occupancy` - Theater occupancy report

## Assumptions & Design
- **Concurrency**: Handled via SQLite `UNIQUE` constraint on `(showId, seatNumber)`.
- **Seat Hold**: Seats are held for 10 minutes upon booking creation.
- **Price Calculation**: Base prices are defined per show/category; 18% GST and ₹50 convenience fee applied at payment.
- **Security**: Passwords hashed with `bcryptjs`. JWT used for session management.
