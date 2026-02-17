const mongoose = require('mongoose');

/**
 * Chalet Model
 * Represents a chalet property that can be booked
 */
const chaletSchema = new mongoose.Schema({
  // Chalet name
  name: {
    type: String,
    required: [true, 'اسم الشاليه مطلوب'],
    trim: true,
    maxlength: [100, 'الاسم لا يمكن أن يتجاوز 100 حرف']
  },
  
  // Chalet location (city, country)
  location: {
    type: String,
    required: [true, 'الموقع مطلوب'],
    trim: true
  },
  
  // Price per night
  price: {
    type: Number,
    required: [true, 'السعر مطلوب'],
    min: [0, 'السعر يجب أن يكون موجباً']
  },
  
  // Detailed description
  description: {
    type: String,
    required: [true, 'الوصف مطلوب'],
    maxlength: [2000, 'الوصف لا يمكن أن يتجاوز 2000 حرف']
  },
  
  // Rating (1-5 stars)
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  
  // Number of reviews
  reviewCount: {
    type: Number,
    default: 0
  },
  
  // Array of image URLs
  images: [{
    type: String
  }],
  
  // Available amenities (Pool, WiFi, Grill, etc.)
  amenities: [{
    type: String,
    enum: ['Pool', 'WiFi', 'Grill', 'Parking', 'AC', 'Heating', 'Kitchen', 'TV', 'Washer']
  }],
  
  // Number of bedrooms
  bedrooms: {
    type: Number,
    required: [true, 'عدد غرف النوم مطلوب'],
    min: 0
  },
  
  // Number of bathrooms
  bathrooms: {
    type: Number,
    required: [true, 'عدد الحمامات مطلوب'],
    min: 0
  },
  
  // Maximum capacity (number of guests)
  capacity: {
    type: Number,
    required: [true, 'العدد الأقصى مطلوب'],
    min: 1
  },
  
  // Additional features/tags
  features: [{
    type: String
  }],
  
  // Whether the chalet is available for booking
  isAvailable: {
    type: Boolean,
    default: true
  },
  
  // Chalet owner (reference to User)
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  
  // Creation date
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
 * Virtual field for formatted price
 */
chaletSchema.virtual('formattedPrice').get(function() {
  return `${this.price} د.إ`;
});

// Export the Chalet model
module.exports = mongoose.model('Chalet', chaletSchema);

