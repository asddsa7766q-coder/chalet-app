import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  MapPin, 
  Wifi, 
  Flame, 
  Waves,
  Users,
  BedDouble,
  Bath,
  Calendar,
  CheckCircle,
  Apple,
  CreditCard
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { chalets } from '../data/chalets';

export default function Details() {
  const { id } = useParams();
  const chalet = chalets.find((c) => c.id === parseInt(id));
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState('');
  const [nights, setNights] = useState(1);

  if (!chalet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            الشاليه غير موجود
          </h2>
          <Link to="/" className="text-[#219EBC] hover:underline">
            العودة للرئيسية
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === chalet.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? chalet.images.length - 1 : prev - 1
    );
  };

  const getAmenityIcon = (amenity) => {
    switch (amenity) {
      case 'Pool':
        return <Waves className="w-5 h-5" />;
      case 'WiFi':
        return <Wifi className="w-5 h-5" />;
      case 'Grill':
        return <Flame className="w-5 h-5" />;
      default:
        return <CheckCircle className="w-5 h-5" />;
    }
  };

  const getAmenityName = (amenity) => {
    switch (amenity) {
      case 'Pool':
        return 'مسبح';
      case 'WiFi':
        return 'واي فاي';
      case 'Grill':
        return 'شواء';
      default:
        return amenity;
    }
  };

  const totalPrice = chalet.price * nights;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navbar />

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-[#219EBC] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>العودة للشاليهات</span>
        </Link>
      </div>

      {/* Image Gallery */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Main Image */}
          <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden">
            <img
              src={chalet.images[currentImageIndex]}
              alt={chalet.name}
              className="w-full h-full object-cover"
            />
            <button
              onClick={prevImage}
              className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full bg-white/90 dark:bg-gray-900/90 shadow-lg hover:bg-white dark:hover:bg-gray-800 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gray-800 dark:text-white" />
            </button>
            <button
              onClick={nextImage}
              className="absolute top-1/2 left-4 -translate-y-1/2 p-2 rounded-full bg-white/90 dark:bg-gray-900/90 shadow-lg hover:bg-white dark:hover:bg-gray-800 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-gray-800 dark:text-white" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {chalet.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentImageIndex
                      ? 'bg-white'
                      : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Thumbnail Grid */}
          <div className="grid grid-cols-2 gap-4">
            {chalet.images.slice(1, 5).map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index + 1)}
                className={`relative h-32 md:h-48 rounded-xl overflow-hidden transition-all ${
                  currentImageIndex === index + 1
                    ? 'ring-4 ring-[#219EBC]'
                    : 'opacity-80 hover:opacity-100'
                }`}
              >
                <img
                  src={image}
                  alt={`${chalet.name} ${index + 2}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-2">
                    {chalet.name}
                  </h1>
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                    <MapPin className="w-5 h-5" />
                    <span>{chalet.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 px-3 py-1 bg-[#219EBC]/10 rounded-full">
                  <Star className="w-5 h-5 fill-[#219EBC] text-[#219EBC]" />
                  <span className="font-semibold text-[#219EBC]">{chalet.rating}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                  <Users className="w-5 h-5 text-[#219EBC]" />
                  <span>{chalet.capacity} شخص</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                  <BedDouble className="w-5 h-5 text-[#219EBC]" />
                  <span>{chalet.bedrooms} غرف نوم</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                  <Bath className="w-5 h-5 text-[#219EBC]" />
                  <span>{chalet.bathrooms} حمامات</span>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                المرافق والخدمات
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {chalet.amenities.map((amenity, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl"
                  >
                    <div className="p-2 bg-[#219EBC]/10 rounded-lg text-[#219EBC]">
                      {getAmenityIcon(amenity)}
                    </div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">
                      {getAmenityName(amenity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                وصف الشاليه
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {chalet.description}
              </p>
              
              {/* Features */}
              {chalet.features && chalet.features.length > 0 && (
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                    مميزات إضافية
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {chalet.features.map((feature, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-[#219EBC]/10 text-[#219EBC] rounded-full text-sm"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Map Placeholder */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                الموقع على الخريطة
              </h2>
              <div className="relative h-64 bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden">
                {/* Map Placeholder - Styled Div */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#219EBC]/20 to-[#023047]/20">
                  <MapPin className="w-12 h-12 text-[#219EBC] mb-2" />
                  <p className="text-gray-600 dark:text-gray-400 text-center px-4">
                    خريطة Google
                    <br />
                    <span className="text-sm">{chalet.location}</span>
                  </p>
                  <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(chalet.location)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 px-4 py-2 bg-[#219EBC] text-white rounded-lg text-sm hover:bg-[#1a8fa3] transition-colors"
                  >
                    فتح في خرائط Google
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-3xl font-bold text-[#219EBC]">{chalet.price}</span>
                <span className="text-gray-500 dark:text-gray-400">د.إ / ليلة</span>
              </div>

              {/* Date Selection */}
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    تاريخ الوصول
                  </label>
                  <div className="relative">
                    <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full pr-10 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#219EBC]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    عدد الليالي
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setNights(Math.max(1, nights - 1))}
                      className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                      -
                    </button>
                    <span className="text-xl font-semibold text-gray-800 dark:text-white">
                      {nights}
                    </span>
                    <button
                      onClick={() => setNights(nights + 1)}
                      className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Price Summary */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-6">
                <div className="flex justify-between text-gray-600 dark:text-gray-400 mb-2">
                  <span>{chalet.price} د.إ × {nights} ليلة</span>
                  <span>{totalPrice} د.إ</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400 mb-2">
                  <span>الخدمة</span>
                  <span>0 د.إ</span>
                </div>
                <div className="flex justify-between font-bold text-gray-800 dark:text-white pt-2 border-t border-gray-200 dark:border-gray-700">
                  <span>الإجمالي</span>
                  <span>{totalPrice} د.إ</span>
                </div>
              </div>

              {/* Book Button */}
              <button className="w-full py-4 bg-[#219EBC] text-white font-semibold rounded-xl hover:bg-[#1a8fa3] transition-colors mb-4">
                احجز الآن
              </button>

              {/* Payment Methods */}
              <div className="text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  طرق الدفع المتاحة
                </p>
                <div className="flex justify-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <Apple className="w-5 h-5" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Apple Pay</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <CreditCard className="w-5 h-5" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Google Pay</span>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                  هل تحتاج مساعدة؟{' '}
                  <a href="tel:+966123456789" className="text-[#219EBC] font-medium">
                    اتصل بنا
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

