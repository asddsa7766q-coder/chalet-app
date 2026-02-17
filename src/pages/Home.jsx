import { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal } from 'lucide-react';
import Navbar from '../components/Navbar';
import ChaletCard from '../components/ChaletCard';
import Footer from '../components/Footer';
import { chalets } from '../data/chalets';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredChalets = useMemo(() => {
    let result = chalets;

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (chalet) =>
          chalet.name.toLowerCase().includes(term) ||
          chalet.location.toLowerCase().includes(term)
      );
    }

    // Price filter
    if (selectedFilter !== 'all') {
      switch (selectedFilter) {
        case 'low':
          result = [...result].sort((a, b) => a.price - b.price);
          break;
        case 'high':
          result = [...result].sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          result = [...result].sort((a, b) => b.rating - a.rating);
          break;
        default:
          break;
      }
    }

    return result;
  }, [searchTerm, selectedFilter]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navbar onSearch={handleSearch} />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#219EBC] via-[#1a8fa3] to-[#023047] py-20 px-4 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-48 h-48 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            شاليهات الأصقعداء
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8">
            أحلى الإجازات في أحلى الأماكن
          </p>
          
          {/* Quick Stats */}
          <div className="flex justify-center gap-8 md:gap-16">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">{chalets.length}+</div>
              <div className="text-white/80 text-sm md:text-base">شاليه</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">5</div>
              <div className="text-white/80 text-sm md:text-base">دول</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">4.8</div>
              <div className="text-white/80 text-sm md:text-base">تقييم</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white dark:bg-gray-800 shadow-sm py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-[#219EBC]" />
            <span className="font-semibold text-gray-800 dark:text-white">تصفية:</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedFilter === 'all'
                  ? 'bg-[#219EBC] text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              الكل
            </button>
            <button
              onClick={() => setSelectedFilter('low')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedFilter === 'low'
                  ? 'bg-[#219EBC] text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              السعر: من الأقل للأعلى
            </button>
            <button
              onClick={() => setSelectedFilter('high')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedFilter === 'high'
                  ? 'bg-[#219EBC] text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              السعر: من الأعلى للأقل
            </button>
            <button
              onClick={() => setSelectedFilter('rating')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedFilter === 'rating'
                  ? 'bg-[#219EBC] text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              الأعلى تقييماً
            </button>
          </div>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-700 dark:text-gray-300"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>المزيد من الفلاتر</span>
          </button>
        </div>
      </div>

      {/* Chalets Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {filteredChalets.length > 0 ? (
          <>
            <div className="mb-6 text-gray-600 dark:text-gray-400">
              تم العثور على {filteredChalets.length} شاليه
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredChalets.map((chalet) => (
                <ChaletCard key={chalet.id} chalet={chalet} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-gray-500 dark:text-gray-400">
              لا توجد شاليهات تطابق بحثك
            </p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

