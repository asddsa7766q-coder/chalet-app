# Backend for Chalet Booking Website

Node.js + Express + MongoDB Backend API

## 📋 Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Server](#running-the-server)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Testing](#testing)

## ✨ Features

- **User Authentication**: Register/Login with JWT tokens
- **Chalet Management**: Full CRUD operations for chalets
- **Booking System**: Create, read, update, delete bookings
- **Search & Filters**: Search chalets by location, price, amenities
- **CORS Enabled**: Ready for React frontend integration
- **RESTful API**: Clean and organized endpoints
- **RTL Support**: Arabic error messages and responses

## 🔧 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## 📦 Installation

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install
```

## ⚙️ Configuration

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/chalet-booking
JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

### MongoDB Connection Options:

**Local MongoDB:**
```
MONGODB_URI=mongodb://localhost:27017/chalet-booking
```

**MongoDB Atlas:**
```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/chalet-booking
```

## 🚀 Running the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will start on http://localhost:5000

## 📡 API Endpoints

### Users Routes (`/api/users`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register new user | Public |
| POST | `/login` | Login user | Public |
| GET | `/me` | Get current user profile | Private |
| PUT | `/me` | Update profile | Private |
| POST | `/change-password` | Change password | Private |

### Chalets Routes (`/api/chalets`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get all chalets | Public |
| GET | `/:id` | Get single chalet | Public |
| POST | `/` | Create chalet | Private |
| PUT | `/:id` | Update chalet | Private |
| DELETE | `/:id` | Delete chalet | Private |

**Query Parameters for GET /**:
- `page` - Page number
- `limit` - Items per page
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `location` - Search by location
- `amenities` - Filter by amenities (comma-separated)
- `search` - Search in name, description, location

### Bookings Routes (`/api/bookings`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get all bookings | Private |
| GET | `/:id` | Get single booking | Private |
| POST | `/` | Create booking | Private |
| PUT | `/:id` | Update booking | Private |
| DELETE | `/:id` | Delete booking | Admin |
| GET | `/user/my-bookings` | Get user's bookings | Private |

## 📂 Project Structure

```
backend/
├── data/
│   └── sampleData.js          # Sample data for testing
├── middleware/
│   └── auth.js                # Authentication middleware
├── models/
│   ├── Booking.js             # Booking model
│   ├── Chalet.js              # Chalet model
│   └── User.js                # User model
├── routes/
│   ├── bookings.js            # Booking routes
│   ├── chalets.js             # Chalet routes
│   └── users.js               # User routes
├── .env                       # Environment variables
├── package.json               # Dependencies
└── server.js                  # Main server file
```

## 🧪 Testing

### Example API Calls

**Register User:**
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "أحمد محمد",
    "email": "test@example.com",
    "password": "password123",
    "phone": "+966501234567"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Get Chalets:**
```bash
curl http://localhost:5000/api/chalets
```

**Create Booking (with token):**
```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -H "x-auth-token: YOUR_JWT_TOKEN" \
  -d '{
    "chaletId": "CHALET_ID",
    "checkIn": "2024-12-20",
    "checkOut": "2024-12-22",
    "guests": 4,
    "customerName": "أحمد محمد",
    "customerPhone": "+966501234567",
    "customerEmail": "test@example.com"
  }'
```

## 🔐 Authentication

All private routes require a JWT token in the header:
```
x-auth-token: YOUR_JWT_TOKEN
```

## 📝 Sample Data

The `sampleData.js` file contains:
- 6 sample chalets with full details
- Sample user credentials
- Sample booking data

## 🛠️ Technologies Used

- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## 📄 License

MIT

