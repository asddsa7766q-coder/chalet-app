const mongoose = require('mongoose');

/**
 * Booking Model
 * Represents a chalet booking/reservation
 */
const bookingSchema = new mongoose.Schema({
  // The chalet being booked (reference to Chalet)
  chalet: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Chalet',
    required: [true, 'الشاليه مطلوب']
  },
  
  // The user making the booking (reference to User)
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'المستخدم مطلوب']
  },
  
  // Check-in date
  checkIn: {
    type: Date,
    required: [true, 'تاريخ الوصول مطلوب']
  },
  
  // Check-out date
  checkOut: {
    type: Date,
    required: [true, 'تاريخ المغادرة مطلوب']
  },
  
  // Number of nights
  nights: {
    type: Number,
    required: true,
    min: 1
  },
  
  // Total price for the booking
  totalPrice: {
    type: Number,
    required: [true, 'السعر الإجمالي مطلوب'],
    min: 0
  },
  
  // Price per night
  pricePerNight: {
    type: Number,
    required: true
  },
  
  // Number of guests
  guests: {
    type: Number,
    required: [true, 'عدد النزلاء مطلوب'],
    min: 1
  },
  
  // Booking status
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending'
  },
  
  // Customer's full name
  customerName: {
    type: String,
    required: [true, 'اسم العميل مطلوب']
  },
  
  // Customer's phone number
  customerPhone: {
    type: String,
    required: [true, 'رقم الهاتف مطلوب']
  },
  
  // Customer's email
  customerEmail: {
    type: String,
    required: [true, 'البريد الإلكتروني مطلوب']
  },
  
  // Special requests or notes
  notes: {
    type: String,
    maxlength: [500, 'الملاحظات لا يمكن أن تتجاوز 500 حرف']
  },
  
  // Payment status
  paymentStatus: {
    type: String,
    enum: ['unpaid', 'paid', 'refunded'],
    default: 'unpaid'
  },
  
  // Payment method
  paymentMethod: {
    type: String,
    enum: ['cash', 'card', 'applePay', 'googlePay', 'bankTransfer'],
    default: 'cash'
  },
  
  // Booking creation date
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

/**
 * Calculate nights automatically before saving
 */
bookingSchema.pre('save', function(next) {
  if (this.checkIn && this.checkOut) {
    const checkInDate = new Date(this.checkIn);
    const checkOutDate = new Date(this.checkOut);
    const diffTime = Math.abs(checkOutDate - checkInDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    this.nights = diffDays > 0 ? diffDays : 1;
  }
  next();
});

/**
 * Virtual for booking status display
 */
bookingSchema.virtual('statusText').get(function() {
  const statusMap = {
    'pending': 'قيد الانتظار',
    'confirmed': 'مؤكد',
    'cancelled': 'ملغى',
    'completed': 'مكتمل'
  };
  return statusMap[this.status] || this.status;
});

// Export the Booking model
module.exports = mongoose.model('Booking', bookingSchema);

