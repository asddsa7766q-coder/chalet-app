const express = require('express');
const jwt = require('jsonwebtoken');
const Booking = require('../models/Booking');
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
 * @route   GET /api/bookings
 * @desc    Get all bookings (with filters)
 * @access  Private
 * 
 * Query params:
 *   - page: page number
 *   - limit: items per page
 *   - status: filter by status
 *   - chaletId: filter by chalet
 */
router.get('/', auth, async (req, res) => {
  try {
    const { page = 1, limit = 10, status, chaletId } = req.query;

    // Build filter - users see only their bookings, admins see all
    const filter = {};
    
    if (req.user.role !== 'admin') {
      filter.user = req.user.id;
    }
    
    if (status) {
      filter.status = status;
    }
    
    if (chaletId) {
      filter.chalet = chaletId;
    }

    // Execute query
    const bookings = await Booking.find(filter)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('chalet', 'name location images price')
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 })
      .select('-__v');

    const count = await Booking.countDocuments(filter);

    res.json({
      success: true,
      data: bookings,
      pagination: {
        total: count,
        page: Number(page),
        pages: Math.ceil(count / limit),
        limit: Number(limit)
      }
    });
  } catch (error) {
    console.error('Get Bookings Error:', error);
    res.status(500).json({
      success: false,
      message: 'خطأ في الخادم',
      error: error.message
    });
  }
});

/**
 * @route   GET /api/bookings/:id
 * @desc    Get single booking by ID
 * @access  Private
 */
router.get('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('chalet', 'name location images price description amenities bedrooms bathrooms capacity')
      .populate('user', 'name email phone');
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'الحجز غير موجود'
      });
    }

    // Check ownership (admin can view any)
    if (booking.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'غير مصرح لك بعرض هذا الحجز'
      });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Get Booking Error:', error);
    res.status(500).json({
      success: false,
      message: 'خطأ في الخادم',
      error: error.message
    });
  }
});

/**
 * @route   POST /api/bookings
 * @desc    Create a new booking
 * @access  Private
 */
router.post('/', auth, async (req, res) => {
  try {
    const {
      chaletId,
      checkIn,
      checkOut,
      guests,
      customerName,
      customerPhone,
      customerEmail,
      notes,
      paymentMethod
    } = req.body;

    // Validate required fields
    if (!chaletId || !checkIn || !checkOut || !guests || !customerName || !customerPhone || !customerEmail) {
      return res.status(400).json({
        success: false,
        message: 'يرجى إكمال جميع الحقول المطلوبة'
      });
    }

    // Get chalet details
    const chalet = await Chalet.findById(chaletId);
    if (!chalet) {
      return res.status(404).json({
        success: false,
        message: 'الشاليه غير موجود'
      });
    }

    // Check if chalet is available
    if (!chalet.isAvailable) {
      return res.status(400).json({
        success: false,
        message: 'الشاليه غير متاح للحجز'
      });
    }

    // Check guest capacity
    if (guests > chalet.capacity) {
      return res.status(400).json({
        success: false,
        message: `الحد الأقصى للنزلاء هو ${chalet.capacity} شخص`
      });
    }

    // Calculate nights and total price
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
    
    if (nights < 1) {
      return res.status(400).json({
        success: false,
        message: 'تاريخ المغادرة يجب أن يكون بعد تاريخ الوصول'
      });
    }

    const totalPrice = chalet.price * nights;

    // Check for overlapping bookings
    const overlappingBooking = await Booking.findOne({
      chalet: chaletId,
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        { checkIn: { $lt: checkOutDate }, checkOut: { $gt: checkInDate } }
      ]
    });

    if (overlappingBooking) {
      return res.status(400).json({
        success: false,
        message: 'التواريخ المطلوبة غير متاحة'
      });
    }

    // Create booking
    const booking = new Booking({
      chalet: chaletId,
      user: req.user.id,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      nights,
      totalPrice,
      pricePerNight: chalet.price,
      guests,
      customerName,
      customerPhone,
      customerEmail,
      notes: notes || '',
      paymentMethod: paymentMethod || 'cash',
      status: 'pending'
    });

    await booking.save();

    res.status(201).json({
      success: true,
      message: 'تم إنشاء الحجز بنجاح',
      data: booking
    });
  } catch (error) {
    console.error('Create Booking Error:', error);
    res.status(500).json({
      success: false,
      message: 'خطأ في الخادم',
      error: error.message
    });
  }
});

/**
 * @route   PUT /api/bookings/:id
 * @desc    Update a booking (cancel or change status)
 * @access  Private
 */
router.put('/:id', auth, async (req, res) => {
  try {
    const { status, paymentStatus, notes } = req.body;

    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'الحجز غير موجود'
      });
    }

    // Check ownership
    if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'غير مصرح لك بتعديل هذا الحجز'
      });
    }

    // Users can only cancel their bookings
    if (req.user.role === 'user' && status && status !== 'cancelled') {
      return res.status(403).json({
        success: false,
        message: 'غير مصرح لك بتغيير حالة الحجز'
      });
    }

    // Build update object
    const updateFields = {};
    if (status) updateFields.status = status;
    if (paymentStatus) updateFields.paymentStatus = paymentStatus;
    if (notes !== undefined) updateFields.notes = notes;

    // Update booking
    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      updateFields,
      { new: true }
    ).populate('chalet', 'name location');

    res.json({
      success: true,
      message: 'تم تحديث الحجز بنجاح',
      data: updatedBooking
    });
  } catch (error) {
    console.error('Update Booking Error:', error);
    res.status(500).json({
      success: false,
      message: 'خطأ في الخادم',
      error: error.message
    });
  }
});

/**
 * @route   DELETE /api/bookings/:id
 * @desc    Delete a booking
 * @access  Private (admin only)
 */
router.delete('/:id', auth, async (req, res) => {
  try {
    // Only admins can delete bookings
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'غير مصرح لك بحذف الحجوزات'
      });
    }

    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'الحجز غير موجود'
      });
    }

    await Booking.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'تم حذف الحجز بنجاح'
    });
  } catch (error) {
    console.error('Delete Booking Error:', error);
    res.status(500).json({
      success: false,
      message: 'خطأ في الخادم',
      error: error.message
    });
  }
});

/**
 * @route   GET /api/bookings/user/my-bookings
 * @desc    Get current user's bookings
 * @access  Private
 */
router.get('/user/my-bookings', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('chalet', 'name location images price')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    console.error('Get My Bookings Error:', error);
    res.status(500).json({
      success: false,
      message: 'خطأ في الخادم',
      error: error.message
    });
  }
});

module.exports = router;

