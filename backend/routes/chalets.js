const express = require('express');
const jwt = require('jsonwebtoken');
const Chalet = require('../models/Chalet');

const router = express.Router();

/**
 * Middleware to check if user is authenticated
 * Verifies JWT token and extracts user info
 */
const auth = (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'غير مصرح لك بالوصول'
    });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'token غير صالح'
    });
  }
};

/**
 * @route   GET /api/chalets
 * @desc    Get all chalets with optional filters
 * @access  Public
 * 
 * Query params:
 *   - page: page number (default: 1)
 *   - limit: items per page (default: 10)
 *   - minPrice: minimum price filter
 *   - maxPrice: maximum price filter
 *   - location: location search
 *   - amenities: filter by amenities (comma-separated)
 */
router.get('/', async (req, res) => {
  try {
    // Extract query parameters
    const { page = 1, limit = 10, minPrice, maxPrice, location, amenities, search } = req.query;

    // Build filter object
    const filter = { isAvailable: true };
    
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    
    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }
    
    if (amenities) {
      const amenityList = amenities.split(',');
      filter.amenities = { $all: amenityList };
    }
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }

    // Execute query with pagination
    const chalets = await Chalet.find(filter)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 })
      .select('-__v');

    // Get total count
    const count = await Chalet.countDocuments(filter);

    // Return response
    res.json({
      success: true,
      data: chalets,
      pagination: {
        total: count,
        page: Number(page),
        pages: Math.ceil(count / limit),
        limit: Number(limit)
      }
    });
  } catch (error) {
    console.error('Get Chalets Error:', error);
    res.status(500).json({
      success: false,
      message: 'خطأ في الخادم',
      error: error.message
    });
  }
});

/**
 * @route   GET /api/chalets/:id
 * @desc    Get single chalet by ID
 * @access  Public
 */
router.get('/:id', async (req, res) => {
  try {
    const chalet = await Chalet.findById(req.params.id).select('-__v');
    
    if (!chalet) {
      return res.status(404).json({
        success: false,
        message: 'الشاليه غير موجود'
      });
    }

    res.json({
      success: true,
      data: chalet
    });
  } catch (error) {
    console.error('Get Chalet Error:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'الشاليه غير موجود'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'خطأ في الخادم',
      error: error.message
    });
  }
});

/**
 * @route   POST /api/chalets
 * @desc    Create a new chalet
 * @access  Private (requires auth)
 */
router.post('/', auth, async (req, res) => {
  try {
    const {
      name,
      location,
      price,
      description,
      images,
      amenities,
      bedrooms,
      bathrooms,
      capacity,
      features,
      isAvailable
    } = req.body;

    // Create new chalet
    const chalet = new Chalet({
      name,
      location,
      price,
      description,
      images: images || [],
      amenities: amenities || [],
      bedrooms,
      bathrooms,
      capacity,
      features: features || [],
      isAvailable: isAvailable !== false,
      owner: req.user.id
    });

    // Save to database
    await chalet.save();

    res.status(201).json({
      success: true,
      message: 'تم إنشاء الشاليه بنجاح',
      data: chalet
    });
  } catch (error) {
    console.error('Create Chalet Error:', error);
    res.status(500).json({
      success: false,
      message: 'خطأ في الخادم',
      error: error.message
    });
  }
});

/**
 * @route   PUT /api/chalets/:id
 * @desc    Update a chalet
 * @access  Private (owner only)
 */
router.put('/:id', auth, async (req, res) => {
  try {
    // Find chalet
    let chalet = await Chalet.findById(req.params.id);
    
    if (!chalet) {
      return res.status(404).json({
        success: false,
        message: 'الشاليه غير موجود'
      });
    }

    // Check ownership (allow admin to edit any chalet)
    if (chalet.owner && chalet.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'غير مصرح لك بتعديل هذا الشاليه'
      });
    }

    // Build update object
    const allowedUpdates = [
      'name', 'location', 'price', 'description', 'images',
      'amenities', 'bedrooms', 'bathrooms', 'capacity', 'features', 'isAvailable'
    ];
    
    const updateFields = {};
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        updateFields[field] = req.body[field];
      }
    });

    // Update chalet
    chalet = await Chalet.findByIdAndUpdate(
      req.params.id,
      updateFields,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'تم تحديث الشاليه بنجاح',
      data: chalet
    });
  } catch (error) {
    console.error('Update Chalet Error:', error);
    res.status(500).json({
      success: false,
      message: 'خطأ في الخادم',
      error: error.message
    });
  }
});

/**
 * @route   DELETE /api/chalets/:id
 * @desc    Delete a chalet
 * @access  Private (owner or admin)
 */
router.delete('/:id', auth, async (req, res) => {
  try {
    const chalet = await Chalet.findById(req.params.id);
    
    if (!chalet) {
      return res.status(404).json({
        success: false,
        message: 'الشاليه غير موجود'
      });
    }

    // Check ownership
    if (chalet.owner && chalet.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'غير مصرح لك بحذف هذا الشاليه'
      });
    }

    // Delete chalet
    await Chalet.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'تم حذف الشاليه بنجاح'
    });
  } catch (error) {
    console.error('Delete Chalet Error:', error);
    res.status(500).json({
      success: false,
      message: 'خطأ في الخادم',
      error: error.message
    });
  }
});

module.exports = router;

