/**
 * Authentication Middleware
 * Protects routes by verifying JWT tokens
 */

const jwt = require('jsonwebtoken');

/**
 * Middleware to protect routes
 * Verifies JWT token from Authorization header
 */
const protect = async (req, res, next) => {
  let token;

  // Check for token in header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header (format: "Bearer <token>")
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');

      // Add user ID to request
      req.user = {
        id: decoded.id,
        role: decoded.role
      };

      next();
    } catch (error) {
      console.error('Auth Error:', error.message);
      return res.status(401).json({
        success: false,
        message: 'غير مصرح لك - token غير صالح'
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'غير مصرح لك - لا يوجد token'
    });
  }
};

/**
 * Middleware to check if user is admin
 */
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: 'غير مصرح لك - يتطلب صلاحيات المسؤول'
    });
  }
};

/**
 * Middleware to check if user is owner or admin
 */
const ownerOrAdmin = (req, res, next, ownerId) => {
  if (req.user && (req.user.id === ownerId || req.user.role === 'admin')) {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: 'غير مصرح لك'
    });
  }
};

module.exports = {
  protect,
  adminOnly,
  ownerOrAdmin
};

