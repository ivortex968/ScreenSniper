# Cinema Booking Platform - Backend Assignment

## Project Overview
Build a complete backend API for a cinema booking platform similar to PVR Cinemas. This system should handle user accounts, movie listings, theater management, seat selection, show bookings, and payment processing.

## Technical Requirements
- **Backend Framework**: Node.js with Express.js
- **Database**: SQLite for development (with proper schema design)
- **Authentication**: JWT tokens
- **API Documentation**: Clear endpoint documentation
- **Error Handling**: Proper error responses with appropriate HTTP status codes
- **Validation**: Input validation for all endpoints

## Database Design Requirements

### Entities to Model
You need to design a database schema that includes the following entities:

1. **Users**
   - User information for registration and login
   - Mobile number for booking confirmations
   - Membership details (optional)

2. **Cities**
   - Cities where theaters are located
   - State information

3. **Theaters**
   - Theater/Cinema information
   - Location and address
   - Total screens
   - Facilities (parking, food court, etc.)

4. **Screens**
   - Individual screens within a theater
   - Screen type (2D, 3D, IMAX, 4DX)
   - Total capacity
   - Sound system (Dolby, DTS, etc.)

5. **Movies**
   - Movie details (title, description, duration)
   - Genre, language, format
   - Release date
   - Rating (U, UA, A)
   - Cast and crew
   - Poster and trailer URLs

6. **Shows**
   - Movie screenings
   - Show date and time
   - Screen assignment
   - Ticket prices by seat category

7. **Seat Layout**
   - Seat arrangement for each screen
   - Seat categories (Regular, Premium, Recliner)
   - Seat numbers and rows

8. **Bookings**
   - User bookings
   - Booking reference number
   - Total amount
   - Booking status

9. **Booked Seats**
   - Seats booked for each show
   - Prevents double booking

10. **Payments**
    - Payment transactions
    - Payment method and status

11. **Snacks/Food**
    - Food and beverage items
    - Prices and availability

12. **Food Orders**
    - F&B orders linked to bookings

### Design Considerations
- **Relationships**: Ensure proper relationships between entities
- **Constraints**: Add appropriate constraints to maintain data integrity
- **Seat Management**: Design to prevent double booking of seats
- **Show Timings**: Handle multiple shows per day
- **Price Variations**: Different prices for different seat categories
- **Booking Reference**: Generate unique booking codes
- **Show Status**: Handle housefull shows

## API Endpoints

### 1. Authentication APIs

#### POST /api/auth/register
Register a new user
```json
Request Body:
{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securePassword123",
    "mobile": "+919876543210",
    "dateOfBirth": "1990-01-01"
}

Response:
{
    "success": true,
    "message": "User registered successfully",
    "userId": 1
}
```

#### POST /api/auth/login
User login
```json
Request Body:
{
    "email": "john@example.com",
    "password": "securePassword123"
}

Response:
{
    "success": true,
    "token": "jwt_token_here",
    "user": {
        "id": 1,
        "name": "John Doe",
        "email": "john@example.com"
    }
}
```

### 2. Location APIs

#### GET /api/cities
Get cities with theaters
```json
Response:
{
    "success": true,
    "cities": [
        {
            "id": 1,
            "name": "Mumbai",
            "state": "Maharashtra",
            "theaterCount": 15
        },
        {
            "id": 2,
            "name": "Delhi",
            "state": "Delhi",
            "theaterCount": 12
        }
    ]
}
```

### 3. Movie APIs

#### GET /api/movies
Get currently running movies
```
Query Parameters:
- city: City ID
- language: Filter by language (Hindi, English, etc.)
- genre: Filter by genre
- format: 2D, 3D, IMAX

Response:
{
    "success": true,
    "movies": [
        {
            "id": 1,
            "title": "Avengers: Endgame",
            "duration": "180 mins",
            "rating": "UA",
            "genre": ["Action", "Adventure", "Sci-Fi"],
            "language": ["English", "Hindi"],
            "formats": ["2D", "3D", "IMAX"],
            "posterUrl": "poster_url",
            "releaseDate": "2024-04-26",
            "imdbRating": 8.4
        }
    ]
}
```

#### GET /api/movies/:id
Get movie details
```json
Response:
{
    "success": true,
    "movie": {
        "id": 1,
        "title": "Avengers: Endgame",
        "synopsis": "The Avengers assemble once more...",
        "duration": "180 mins",
        "rating": "UA",
        "genre": ["Action", "Adventure", "Sci-Fi"],
        "language": ["English", "Hindi"],
        "formats": ["2D", "3D", "IMAX"],
        "cast": [
            {
                "name": "Robert Downey Jr.",
                "role": "Tony Stark / Iron Man"
            }
        ],
        "crew": {
            "director": "Anthony Russo, Joe Russo",
            "producer": "Kevin Feige"
        },
        "posterUrl": "poster_url",
        "trailerUrl": "trailer_url"
    }
}
```

#### GET /api/movies/upcoming
Get upcoming movies

### 4. Theater APIs

#### GET /api/theaters
Get theaters by city
```
Query Parameters:
- cityId: City ID (required)
- movieId: Filter theaters showing specific movie

Response:
{
    "success": true,
    "theaters": [
        {
            "id": 1,
            "name": "PVR Phoenix Mall",
            "address": "Phoenix MarketCity, Kurla West, Mumbai",
            "facilities": ["Parking", "Food Court", "Wheelchair Accessible"],
            "screens": 8,
            "latitude": 19.0860,
            "longitude": 72.8886
        }
    ]
}
```

### 5. Show APIs

#### GET /api/shows
Get shows for a movie
```
Query Parameters:
- movieId: Movie ID (required)
- cityId: City ID (required)
- date: Show date (YYYY-MM-DD)

Response:
{
    "success": true,
    "date": "2024-03-20",
    "shows": [
        {
            "theaterId": 1,
            "theaterName": "PVR Phoenix Mall",
            "shows": [
                {
                    "showId": 101,
                    "showTime": "10:30 AM",
                    "format": "2D",
                    "language": "English",
                    "screenName": "Screen 1",
                    "soundSystem": "Dolby Atmos",
                    "availableSeats": 120,
                    "totalSeats": 200,
                    "prices": {
                        "regular": 200,
                        "premium": 300,
                        "recliner": 500
                    }
                }
            ]
        }
    ]
}
```

### 6. Seat APIs

#### GET /api/shows/:showId/seats
Get seat layout and availability
```json
Response:
{
    "success": true,
    "screen": "Screen 1",
    "seatLayout": {
        "regular": {
            "rows": ["A", "B", "C", "D", "E"],
            "seatsPerRow": 20,
            "price": 200
        },
        "premium": {
            "rows": ["F", "G", "H"],
            "seatsPerRow": 20,
            "price": 300
        },
        "recliner": {
            "rows": ["I", "J"],
            "seatsPerRow": 15,
            "price": 500
        }
    },
    "bookedSeats": ["A5", "A6", "B10", "B11", "F8", "F9"],
    "blockedSeats": ["C15", "C16"]
}
```

### 7. Booking APIs

#### POST /api/bookings/create
Create a booking (requires authentication)
```json
Request Body:
{
    "showId": 101,
    "seats": ["F10", "F11"],
    "totalAmount": 600,
    "userDetails": {
        "email": "john@example.com",
        "mobile": "+919876543210"
    }
}

Response:
{
    "success": true,
    "bookingId": "PVR123456",
    "message": "Booking confirmed",
    "totalAmount": 600,
    "showDetails": {
        "movie": "Avengers: Endgame",
        "theater": "PVR Phoenix Mall",
        "screen": "Screen 1",
        "showTime": "10:30 AM",
        "date": "2024-03-20",
        "seats": ["F10", "F11"]
    }
}
```

#### GET /api/bookings
Get user's booking history (requires authentication)

#### GET /api/bookings/:bookingId
Get booking details

#### POST /api/bookings/:bookingId/cancel
Cancel booking (requires authentication)

### 8. Food & Beverage APIs

#### GET /api/fnb/menu
Get F&B menu
```json
Response:
{
    "success": true,
    "categories": [
        {
            "name": "Popcorn",
            "items": [
                {
                    "id": 1,
                    "name": "Regular Salted Popcorn",
                    "size": "Medium",
                    "price": 200,
                    "isVeg": true
                },
                {
                    "id": 2,
                    "name": "Cheese Popcorn",
                    "size": "Large",
                    "price": 350,
                    "isVeg": true
                }
            ]
        },
        {
            "name": "Beverages",
            "items": [...]
        }
    ]
}
```

#### POST /api/fnb/order
Add F&B to booking
```json
Request Body:
{
    "bookingId": "PVR123456",
    "items": [
        {
            "itemId": 1,
            "quantity": 2
        },
        {
            "itemId": 5,
            "quantity": 2
        }
    ]
}
```

### 9. Payment APIs

#### POST /api/payments/initiate
Initiate payment for booking
```json
Request Body:
{
    "bookingId": "PVR123456",
    "paymentMethod": "card",
    "includesFnb": true
}

Response:
{
    "success": true,
    "transactionId": "TXN789456",
    "amount": 1000,
    "breakdown": {
        "tickets": 600,
        "fnb": 400,
        "convenienceFee": 50,
        "gst": 90,
        "total": 1140
    }
}
```

#### POST /api/payments/confirm
Confirm payment

### 10. Admin APIs (Bonus)

#### POST /api/admin/movies
Add new movie

#### POST /api/admin/shows
Create show schedule

#### PUT /api/admin/shows/:id
Update show details

#### GET /api/admin/reports/occupancy
Get theater occupancy reports

## Implementation Requirements

### 1. Middleware
- Authentication middleware using JWT
- Request validation middleware
- Error handling middleware
- Logging middleware

### 2. Security
- Password hashing using bcrypt
- Input sanitization
- SQL injection prevention
- Rate limiting on APIs

### 3. Features to Implement
- Seat selection with real-time availability
- Prevent double booking of seats
- Show timing validation (can't book past shows)
- Generate unique booking reference (e.g., PVR123456)
- Calculate total with taxes and convenience fees
- Seat hold mechanism (10-minute timer)
- Age restriction validation for A-rated movies
- Cancellation policy (e.g., 2 hours before show)
- F&B combo offers

### 4. Error Handling
Implement proper error responses:
- 400 Bad Request - Invalid input
- 401 Unauthorized - Missing/invalid token
- 403 Forbidden - Insufficient permissions
- 404 Not Found - Resource not found
- 409 Conflict - Seats already booked
- 410 Gone - Show already started
- 500 Internal Server Error

## Important Considerations
1. **Seat Blocking**: Temporarily block seats during booking process
2. **Show Timing**: Don't allow booking for past shows
3. **Concurrent Booking**: Handle multiple users booking same seats
4. **Price Calculation**: Include taxes and convenience fees
5. **Booking Window**: Set cutoff time for bookings (e.g., 30 mins before show)
6. **Seat Categories**: Different pricing for different seat types

## Deliverables
1. Complete source code with proper folder structure
2. SQLite database with:
   - Complete schema design (CREATE TABLE statements)
   - Seed data including:
     - 5+ cities with theaters
     - 10+ movies (mix of current and upcoming)
     - Multiple shows per movie
     - Sample seat layouts
     - F&B menu items
   - Documentation explaining your design decisions
3. Postman collection with all API endpoints
4. README.md with:
   - Setup instructions
   - Database design explanation
   - API documentation
   - Assumptions made

## Folder Structure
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
│   │   └── paymentController.js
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
│   │   └── ...
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── movieRoutes.js
│   │   ├── theaterRoutes.js
│   │   ├── bookingRoutes.js
│   │   └── ...
│   ├── utils/
│   │   ├── helpers.js
│   │   ├── seatHelper.js
│   │   ├── bookingReference.js
│   │   └── constants.js
│   └── app.js
├── database/
│   ├── schema.sql
│   └── seeds.sql
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Bonus Points
- Implement seat hold/release mechanism
- Add movie recommendations
- Implement membership/loyalty program
- Add group booking discounts
- Create seat selection algorithm for best available seats
- Implement dynamic pricing for peak hours
- Add notification system for booking confirmations
- Create analytics dashboard for theater owners
- Implement refund processing
- Deploy the application

## Submission Guidelines
1. Push your code to a GitHub repository
2. Include clear setup instructions in README
3. Provide sample API requests in Postman collection
4. Document your database design decisions
5. Include comprehensive seed data for testing
6. Mention any assumptions made during development

Good luck! This assignment will test your ability to build a cinema booking system with complex seat management, show scheduling, and real-time availability tracking.