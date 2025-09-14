# Movie Booking System

A full-stack web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) for booking movie tickets. This project implements a complete movie booking system similar to BookMyShow with features like cinema listings, seat selection, booking management, and user authentication.

## 🚀 Features

### Core Functionality
- **User Authentication**: Registration, login, and profile management
- **Cinema & Movie Listings**: Browse cinemas and their current movie offerings
- **Show Management**: View available showtimes for movies
- **Interactive Seat Selection**: Visual seat layout with real-time availability
- **Booking System**: Complete booking flow with confirmation
- **Booking History**: View and manage past bookings
- **Booking Cancellation**: Cancel bookings (for future shows)

### Bonus Features
- **Real-time Seat Blocking**: Temporary seat blocking to prevent double bookings
- **Responsive Design**: Mobile-friendly interface
- **Admin Panel Ready**: Backend APIs for admin functionality
- **Secure Authentication**: JWT-based authentication with password hashing

## 🛠 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Database (with Docker)
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Joi** - Input validation
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing

### Frontend
- **React.js** - Frontend framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **CSS3** - Styling with custom CSS

### Database
- **PostgreSQL 15** - Primary database
- **Docker** - Containerized database setup

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (v8 or higher)
- **Docker** and **Docker Compose**
- **Git**

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd movie-booking-system
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install all dependencies (root, backend, and frontend)
npm run install-all
```

### 3. Database Setup

#### Using Docker (Recommended)
```bash
# Start PostgreSQL database
docker-compose up -d

# Wait for the database to be ready (about 10-15 seconds)
# The database will be automatically initialized with tables and sample data
```

#### Manual Database Setup (Alternative)
If you prefer to use a local PostgreSQL installation:

1. Create a database named `movie_booking_db`
2. Update the database configuration in `backend/.env`
3. Run the SQL scripts manually:
   ```bash
   psql -U postgres -d movie_booking_db -f backend/database/init.sql
   psql -U postgres -d movie_booking_db -f backend/database/sample_data.sql
   ```

### 4. Environment Configuration

#### Backend Environment Variables
Create a `.env` file in the `backend` directory:

```bash
# Copy the example file
cp backend/env.example backend/.env
```

Edit `backend/.env` with your configuration:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=movie_booking_db
DB_USER=postgres
DB_PASSWORD=password

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
JWT_EXPIRE=7d

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
CLIENT_URL=http://localhost:3000
```

**Important**: Change the `JWT_SECRET` to a secure random string for production use.

### 5. Start the Application

#### Development Mode (Both Frontend and Backend)
```bash
# Start both frontend and backend concurrently
npm run dev
```

#### Start Individual Services
```bash
# Backend only (Terminal 1)
npm run server

# Frontend only (Terminal 2)
npm run client
```

### 6. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## 📁 Project Structure

```
movie-booking-system/
├── backend/
│   ├── config/
│   │   └── database.js          # Database configuration
│   ├── database/
│   │   ├── init.sql             # Database schema
│   │   └── sample_data.sql      # Sample data
│   ├── middleware/
│   │   ├── auth.js              # Authentication middleware
│   │   └── validation.js        # Input validation
│   ├── models/
│   │   ├── User.js              # User model
│   │   ├── Cinema.js            # Cinema model
│   │   ├── Movie.js             # Movie model
│   │   ├── Show.js              # Show model
│   │   └── Booking.js           # Booking model
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   ├── cinemas.js           # Cinema routes
│   │   ├── movies.js            # Movie routes
│   │   ├── shows.js             # Show routes
│   │   ├── bookings.js          # Booking routes
│   │   └── users.js             # User routes
│   ├── package.json
│   ├── server.js                # Main server file
│   └── env.example              # Environment variables example
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js        # Navigation component
│   │   │   └── ProtectedRoute.js # Route protection
│   │   ├── context/
│   │   │   └── AuthContext.js   # Authentication context
│   │   ├── pages/
│   │   │   ├── Home.js          # Home page
│   │   │   ├── Login.js         # Login page
│   │   │   ├── Register.js      # Registration page
│   │   │   ├── CinemaDetails.js # Cinema details page
│   │   │   ├── MovieDetails.js  # Movie details page
│   │   │   ├── SeatSelection.js # Seat selection page
│   │   │   ├── BookingConfirmation.js # Booking confirmation
│   │   │   ├── BookingHistory.js # Booking history page
│   │   │   └── Profile.js       # User profile page
│   │   ├── App.js               # Main App component
│   │   ├── index.js             # Entry point
│   │   └── index.css            # Global styles
│   └── package.json
├── docker-compose.yml           # Docker configuration
├── package.json                 # Root package.json
└── README.md                    # This file
```

## 🗄️ Database Schema

The application uses the following main entities:

### Users
- User authentication and profile information
- Password hashing with bcrypt

### Cinemas
- Cinema information (name, location, city)
- One-to-many relationship with screens

### Screens
- Screen details within cinemas
- Fixed seat layout (configurable rows/columns)

### Movies
- Movie information (title, description, duration, etc.)
- One-to-many relationship with shows

### Shows
- Show schedules (movie, screen, date, time, price)
- Many-to-one relationships with movies and screens

### Bookings
- User bookings with seat selections
- JSON storage for seat positions
- Booking status tracking

### Blocked Seats
- Temporary seat blocking for real-time booking
- Automatic expiration cleanup

## 🔧 Configuration Files

### Database Configuration
The database connection is configured in `backend/config/database.js`. Key settings:

```javascript
// Database connection settings
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'movie_booking_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  max: 20, // Connection pool size
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
};
```

### Frontend Configuration
The frontend is configured to proxy API requests to the backend:

```json
{
  "proxy": "http://localhost:5000"
}
```

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Cinemas
- `GET /api/cinemas` - Get all cinemas
- `GET /api/cinemas/:id` - Get cinema by ID
- `GET /api/cinemas/:id/movies` - Get movies at cinema
- `GET /api/cinemas/:id/screens` - Get screens at cinema

### Movies
- `GET /api/movies` - Get all movies
- `GET /api/movies/:id` - Get movie by ID
- `GET /api/movies/:id/shows` - Get shows for movie

### Shows
- `GET /api/shows/:id` - Get show with seat layout
- `POST /api/shows/:id/block-seats` - Block seats temporarily
- `POST /api/shows/:id/release-seats` - Release blocked seats

### Bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/my-bookings` - Get user bookings
- `GET /api/bookings/:id` - Get booking by ID
- `PUT /api/bookings/:id/cancel` - Cancel booking

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/change-password` - Change password
- `DELETE /api/users/account` - Delete account

## 🧪 Sample Data

The application comes with comprehensive sample data including:

- **10 Cinemas** across Mumbai, Delhi, and Bangalore
- **25+ Screens** with different capacities
- **10 Popular Movies** with complete details
- **200+ Shows** for the next 7 days
- **Test Users** including an admin account
- **Sample Bookings** for testing

### Test Accounts
- **Admin**: `admin@moviebooking.com` / `password`
- **Regular Users**: 
  - `john.doe@example.com` / `password`
  - `jane.smith@example.com` / `password`
  - `bob.johnson@example.com` / `password`

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Joi schema validation
- **SQL Injection Protection**: Parameterized queries
- **CORS Configuration**: Controlled cross-origin requests
- **Rate Limiting**: API request rate limiting
- **Helmet**: Security headers

## 🚀 Deployment

### Production Environment Variables
```env
NODE_ENV=production
DB_HOST=your_production_db_host
DB_PORT=5432
DB_NAME=your_production_db_name
DB_USER=your_production_db_user
DB_PASSWORD=your_secure_db_password
JWT_SECRET=your_very_secure_jwt_secret_key
CLIENT_URL=https://your-frontend-domain.com
```

### Build for Production
```bash
# Build frontend
cd frontend
npm run build

# Start production server
cd ../backend
npm start
```

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure Docker is running
   - Check if PostgreSQL container is up: `docker ps`
   - Verify database credentials in `.env`

2. **Port Already in Use**
   - Change PORT in backend `.env` file
   - Update frontend proxy in `package.json`

3. **Authentication Issues**
   - Check JWT_SECRET in `.env`
   - Verify token expiration settings

4. **CORS Errors**
   - Ensure CLIENT_URL matches your frontend URL
   - Check backend CORS configuration

### Database Reset
```bash
# Stop and remove containers
docker-compose down -v

# Restart with fresh data
docker-compose up -d
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Author

Created as a hiring assignment to demonstrate full-stack development skills with MERN stack and PostgreSQL.

## 📞 Support

For support or questions, please contact the development team or create an issue in the repository.