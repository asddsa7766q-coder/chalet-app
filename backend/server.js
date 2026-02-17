/**
 * Chalet Booking Backend Server
 * Node.js + Express + MongoDB
 * 
 * This is the main entry point for the backend API
 * It connects to MongoDB and sets up all routes
 */

require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import routes
const userRoutes = require('./routes/users');
const chaletRoutes = require('./routes/chalets');
const bookingRoutes = require('./routes/bookings');

// Import sample data for testing
const { sampleChalets } = require('./data/sampleData');

const app = express();
const PORT = process.env.PORT || 5000;

/**
 * ============================================
 * MIDDLEWARE CONFIGURATION
 * ============================================
 */

// Enable CORS (Cross-Origin Resource Sharing)
// Allows frontend to communicate with backend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Parse JSON request bodies
app.use(express.json());

// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

/**
 * ============================================
 * ROUTES
 * ============================================
 */

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'مرحباً بك في API حجز الشاليهات',
    version: '1.0.0'
  });
});

// API routes
app.use('/api/users', userRoutes);      // User authentication routes
app.use('/api/chalets', chaletRoutes);  // Chalet CRUD routes
app.use('/api/bookings', bookingRoutes); // Booking CRUD routes

/**
 * ============================================
 * DATABASE CONNECTION
 * ============================================
 */

/**
 * Connect to MongoDB
 * Uses connection string from .env file
 */
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/chalet-booking';
    
    await mongoose.connect(mongoURI);
    
    console.log('✅ تم الاتصال بقاعدة البيانات بنجاح');
    
    // Optionally load sample data on first run
    // await loadSampleData();
    
  } catch (error) {
    console.error('❌ خطأ في الاتصال بقاعدة البيانات:', error.message);
    process.exit(1);
  }
};

/**
 * ============================================
 * ERROR HANDLING MIDDLEWARE
 * ============================================
 */

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'الصفحة غير موجودة'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'خطأ في الخادم',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

/**
 * ============================================
 * START SERVER
 * ============================================
 */

app.listen(PORT, () => {
  console.log(`🚀 الخادم يعمل على المنفذ ${PORT}`);
  console.log(`📱 API متاح على: http://localhost:${PORT}`);
  console.log(`🔗 نقاط النهاية:`);
  console.log(`   - المستخدمين: http://localhost:${PORT}/api/users`);
  console.log(`   - الشاليهات: http://localhost:${PORT}/api/chalets`);
  console.log(`   - الحجوزات: http://localhost:${PORT}/api/bookings`);
});

// Connect to database
connectDB();

/**
 * ============================================
 * EXPORT FOR TESTING
 * ============================================
 */

module.exports = app;

