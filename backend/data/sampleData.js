/**
 * Sample Data for Testing
 * This file contains example chalets and bookings for development
 */

const sampleChalets = [
  {
    name: 'شالهيات جنين السياحية',
    location: ' الخبر - المنطقة الشرقية',
    price: 450,
    description: 'شالية فاخر يطل على البحر مباشرة مع إطلالة ساحرة. يتميز بتصميم عصري وأنيق، مجهز بكافة وسائل الراحة الحديثة. يتضمن مسبح خاص، غرفة معيشة واسعة، ومطبخ مجهز بالكامل.',
    rating: 4.8,
    reviewCount: 124,
    images: [
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800',
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'
    ],
    amenities: ['Pool', 'WiFi', 'Grill', 'Parking', 'AC', 'Kitchen'],
    bedrooms: 3,
    bathrooms: 2,
    capacity: 8,
    features: ['إطلالة بحرية', 'مسبح خاص', 'propylene', 'جلسة خارجية'],
    isAvailable: true
  },
  {
    name: 'شالية الجبال الخضراء',
    location: 'الطائف - مكة المكرمة',
    price: 350,
    description: 'شالية جبلي مميز بين أشجار الصنوبر والطبيعة الخلابة. هواء نقي وإطلالة جبلية ساحرة. مثالي للعائلات الباحثين عن الهدوء والاسترخاء.',
    rating: 4.6,
    reviewCount: 89,
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800',
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800',
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800'
    ],
    amenities: ['WiFi', 'Grill', 'Parking', 'Heating', 'Kitchen', 'TV'],
    bedrooms: 2,
    bathrooms: 1,
    capacity: 6,
    features: ['إطلالة جبلية', 'حديقة خاصة', 'بروجا'],
    isAvailable: true
  },
  {
    name: 'شالية الليلك',
    location: 'الدمام - المنطقة الشرقية',
    price: 380,
    description: 'شالية أنيق位于城市中心，交通便利。配备所有现代设施，包括游泳池、烧烤设施和高速无线网络。非常适合家庭或朋友团体的周末度假。',
    rating: 4.5,
    reviewCount: 67,
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800'
    ],
    amenities: ['Pool', 'WiFi', 'Grill', 'Parking', 'AC', 'TV', 'Washer'],
    bedrooms: 3,
    bathrooms: 2,
    capacity: 10,
    features: ['موقع مركزي', 'مسبح', 'صالون كبير'],
    isAvailable: true
  },
  {
    name: 'شالية الواحة',
    location: 'الرياض - منطقة الرياض',
    price: 280,
    description: 'شالية صحراوي مع تصميم عربي أصيل. يتميز بفناء داخلي وحديقة نخيل. تجربة فريدة للاستمتاع بالصحراء.',
    rating: 4.3,
    reviewCount: 45,
    images: [
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800',
      'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800'
    ],
    amenities: ['WiFi', 'Grill', 'Parking', 'AC', 'Kitchen'],
    bedrooms: 2,
    bathrooms: 1,
    capacity: 6,
    features: ['فناء عربي', 'حديقة نخيل'],
    isAvailable: true
  },
  {
    name: 'شالية اللؤلؤ',
    location: 'جدة - منطقة مكة المكرمة',
    price: 520,
    description: 'شالية فاخر على الكورنيش مع إطلالة بحرية مميزة. تصميم عصري داخلي مع جميع الكماليات. مثالي للمناسبات والاحتفالات.',
    rating: 4.9,
    reviewCount: 156,
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800'
    ],
    amenities: ['Pool', 'WiFi', 'Grill', 'Parking', 'AC', 'Heating', 'Kitchen', 'TV', 'Washer'],
    bedrooms: 4,
    bathrooms: 3,
    capacity: 12,
    features: ['كورنيش جدة', 'جاكوزي', 'غرفة سينما'],
    isAvailable: true
  },
  {
    name: 'شالية الغروب',
    location: 'أبها - منطقة عسير',
    price: 320,
    description: 'شالية جنوبي جميل في منطقة أبها الخضراء. إطلالة على الجبال والضباب. الهواء النقي والطبيعة الساحرة.',
    rating: 4.7,
    reviewCount: 98,
    images: [
      'https://images.unsplash.com/photo-1464146072230-91cabc968266?w=800',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800'
    ],
    amenities: ['WiFi', 'Grill', 'Parking', 'Heating', 'Kitchen', 'TV'],
    bedrooms: 3,
    bathrooms: 2,
    capacity: 8,
    features: ['إطلالة جبلية', 'ضباب', 'هواء نقي'],
    isAvailable: true
  }
];

// Sample user for testing
const sampleUser = {
  name: 'أحمد محمد',
  email: 'test@example.com',
  password: 'password123',
  phone: '+966501234567'
};

// Sample booking for testing
const sampleBooking = {
  checkIn: '2024-12-20',
  checkOut: '2024-12-22',
  guests: 4,
  customerName: 'أحمد محمد',
  customerPhone: '+966501234567',
  customerEmail: 'test@example.com',
  notes: 'نحتاج سرير أطفال',
  paymentMethod: 'applePay'
};

module.exports = {
  sampleChalets,
  sampleUser,
  sampleBooking
};

