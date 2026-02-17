import { Facebook, Instagram, Twitter, Phone, Mail, MapPin, Home } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#219EBC] to-[#023047] flex items-center justify-center">
                <Home className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#219EBC]">شاليهات الاصدقاء</h2>
                <p className="text-xs text-[#219EBC]">أحلى الإجازات</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              منصتك الأولى لحجز أفضل الشاليهات في المنطقة. استمتع بإجازتك مع عائلتك وأصدقائك في أجمل الوجهات.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-[#219EBC] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-[#219EBC] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-[#219EBC] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-[#219EBC] transition-colors">الرئيسية</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#219EBC] transition-colors">الشاليهات</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#219EBC] transition-colors">من نحن</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#219EBC] transition-colors">اتصل بنا</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">تواصل معنا</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400">
                <Phone className="w-5 h-5 text-[#219EBC]" />
                <span>+966 12 345 6789</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="w-5 h-5 text-[#219EBC]" />
                <span>info@al-asqda.com</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-5 h-5 text-[#219EBC]" />
                <span>المملكة العربية السعودية</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} شاليهات الاصدقاء. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}

