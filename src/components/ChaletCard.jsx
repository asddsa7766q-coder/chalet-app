import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Star } from 'lucide-react';

export default function ChaletCard({ chalet }) {
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const getAmenityIcon = (amenity) => {
    switch (amenity) {
      case 'Pool':
        return '🏊';
      case 'WiFi':
        return '📶';
      case 'Grill':
        return '🍖';
      default:
        return '✓';
    }
  };

  return (
    <Link to={`/chalet/${chalet.id}`} className="block group">
      <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        {/* Image Container */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={chalet.images[0]}
            alt={chalet.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          {/* Favorite Button */}
          <button
            onClick={toggleFavorite}
            className="absolute top-3 left-3 p-2 rounded-full bg-white/90 dark:bg-gray-900/90 shadow-md hover:bg-white dark:hover:bg-gray-800 transition-colors"
            aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                isFavorite
                  ? 'fill-red-500 text-red-500'
                  : 'text-gray-400 dark:text-gray-300'
              }`}
            />
          </button>
          {/* Rating Badge */}
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-black/50 text-white text-sm">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span>{chalet.rating}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2 line-clamp-1">
            {chalet.name}
          </h3>
          
          <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 mb-3">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{chalet.location}</span>
          </div>

          {/* Amenities */}
          <div className="flex gap-2 mb-3">
            {chalet.amenities.slice(0, 3).map((amenity, index) => (
              <span
                key={index}
                className="text-lg"
                title={amenity}
              >
                {getAmenityIcon(amenity)}
              </span>
            ))}
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-[#219EBC]">{chalet.price}</span>
              <span className="text-gray-500 dark:text-gray-400 mr-1">د.إ / ليلة</span>
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {chalet.bedrooms} غرف
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

