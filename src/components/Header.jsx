import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
const Header = () => {
  const {
    language,
    toggleLanguage
  } = useLanguage();
  const {
    user
  } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const t = language === 'en' ? {
    products: 'Products',
    pricing: 'Pricing',
    login: 'Log in',
    startFree: 'Start Free',
    dashboard: 'Dashboard',
    productsOverview: 'All Products'
  } : {
    products: 'المنتجات',
    pricing: 'الأسعار',
    login: 'تسجيل الدخول',
    startFree: 'ابدأ مجاناً',
    dashboard: 'لوحة التحكم',
    productsOverview: 'كل المنتجات'
  };
  const products = [{
    path: '/products/ads-library',
    label: language === 'en' ? 'Ads Library' : 'مكتبة الإعلانات'
  }, {
    path: '/products/competitor-tracking',
    label: language === 'en' ? 'Competitor Tracking' : 'تتبع المنافسين'
  }, {
    path: '/products/sector-intelligence',
    label: language === 'en' ? 'Sector Intelligence' : 'ذكاء القطاعات'
  }, {
    path: '/products/content-intelligence',
    label: language === 'en' ? 'Content Intelligence' : 'ذكاء المحتوى'
  }, {
    path: '/products/influencers',
    label: language === 'en' ? 'Influencers' : 'المؤثرين'
  }, {
    path: '/products/price-monitor',
    label: language === 'en' ? 'Price Monitor' : 'مراقب الأسعار'
  }, {
    path: '/products/brand-health',
    label: language === 'en' ? 'Brand Health' : 'صحة العلامة'
  }, {
    path: '/products/reports-center',
    label: language === 'en' ? 'Reports Center' : 'مركز التقارير'
  }];
  return <header className="fixed top-0 left-0 right-0 z-50 bg-[#071421]/95 backdrop-blur-lg border-b border-[#1E3A5F] text-white font-arabic">
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
             <img src="https://horizons-cdn.hostinger.com/063d55ae-4971-4283-9e3e-8986e7454d80/logo-JLoQF.png" alt="Markeet Scope" className="h-8 w-auto" />
             <span className="text-2xl font-bold text-white">Markeet<span className="text-[#3EC7E0]">Scope</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-6 rtl:space-x-reverse">
             <div className="relative group">
              <button className="flex items-center space-x-1 rtl:space-x-reverse text-sm font-medium text-gray-300 hover:text-[#3EC7E0] transition-colors h-20">
                <span>{t.products}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 rtl:left-auto rtl:right-0 w-64 bg-[#0F2439] rounded-b-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-[#1E3A5F] border-t-0 p-2 grid gap-1">
                <Link to="/products" className="block px-4 py-2.5 text-sm font-bold text-[#3EC7E0] hover:bg-[#1E3A5F] rounded-lg transition-colors border-b border-[#1E3A5F] mb-1">
                    {t.productsOverview}
                </Link>
                {products.map(p => <Link key={p.path} to={p.path} className="block px-4 py-2.5 text-sm text-gray-300 hover:bg-[#1E3A5F] hover:text-white rounded-lg transition-colors">
                    {p.label}
                  </Link>)}
              </div>
            </div>

            <Link to="/pricing" className="text-sm font-medium text-gray-300 hover:text-[#3EC7E0] transition-colors">{t.pricing}</Link>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <button onClick={toggleLanguage} className="p-2 rounded-lg hover:bg-[#1E3A5F] transition-colors text-gray-300">
              <Globe className="w-5 h-5" />
            </button>

            {user ? <div className="hidden lg:flex items-center gap-4">
                 <Link to="/dashboard">
                    <Button className="bg-[#3EC7E0] text-[#071421] hover:bg-[#3EC7E0]/90 font-bold">
                      {t.dashboard}
                    </Button>
                 </Link>
               </div> : <div className="hidden lg:flex items-center gap-4">
                <Link to="/login" className="text-sm font-bold text-gray-300 hover:text-[#3EC7E0] transition-colors">
                  {t.login}
                </Link>
                <Link to="/signup">
                  <Button className="bg-gradient-to-r from-[#3EC7E0] to-[#2EA3F2] text-white h-11 px-6 font-bold rounded-xl shadow-lg shadow-[#3EC7E0]/20 border border-transparent hover:scale-105 transition-transform">
                    {t.startFree}
                  </Button>
                </Link>
              </div>}

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-gray-300">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && <motion.div initial={{
          opacity: 0,
          height: 0
        }} animate={{
          opacity: 1,
          height: 'auto'
        }} exit={{
          opacity: 0,
          height: 0
        }} className="lg:hidden bg-[#0F2439] border-t border-[#1E3A5F] overflow-hidden">
              <div className="py-4 px-4 space-y-3">
                 <div>
                   <button onClick={() => setProductsOpen(!productsOpen)} className="w-full flex items-center justify-between py-3 text-white font-medium">
                     <span>{t.products}</span>
                     <ChevronDown className={`w-4 h-4 transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
                   </button>
                   {productsOpen && <div className="pl-4 rtl:pl-0 rtl:pr-4 space-y-2 mb-4 bg-[#071421] rounded-lg p-3 border border-[#1E3A5F]">
                        <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-bold text-[#3EC7E0] border-b border-[#1E3A5F] mb-1">{t.productsOverview}</Link>
                        {products.map(p => <Link key={p.path} to={p.path} onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm text-gray-400">{p.label}</Link>)}
                     </div>}
                 </div>
                 <Link to="/pricing" onClick={() => setMobileMenuOpen(false)} className="block py-3 text-white font-medium border-t border-[#1E3A5F]">{t.pricing}</Link>
                 
                 {!user ? <div className="grid gap-3 pt-4">
                     <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                       <Button variant="outline" className="w-full h-12 border-[#1E3A5F] text-white font-bold hover:bg-[#1E3A5F]">{t.login}</Button>
                     </Link>
                     <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
                       <Button className="w-full h-12 bg-[#3EC7E0] text-[#071421] font-bold">{t.startFree}</Button>
                     </Link>
                   </div> : <div className="pt-4">
                     <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                        <Button className="w-full h-12 bg-[#3EC7E0] text-[#071421]">{t.dashboard}</Button>
                     </Link>
                   </div>}
              </div>
            </motion.div>}
        </AnimatePresence>
      </nav>
    </header>;
};
export default Header;