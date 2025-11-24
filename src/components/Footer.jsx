
import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Shield, FileText, ExternalLink } from 'lucide-react';

const Footer = () => {
  const { language } = useLanguage();

  const t = language === 'en' ? {
    desc: 'Sudan\'s First Integrated Market Intelligence Platform. Empowering businesses with real-time data on ads, competitors, and consumer behavior.',
    products: 'Products',
    quickLinks: 'Quick Links',
    support: 'Support',
    contact: 'Contact Us',
    rights: '© 2025 MarketScope. All rights reserved.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    landing: 'Landing Page'
  } : {
    desc: 'منصة ذكاء السوق السوداني الأولى المتكاملة. نمكّن الشركات ببيانات لحظية عن الإعلانات، المنافسين، وسلوك المستهلك.',
    products: 'المنتجات',
    quickLinks: 'روابط سريعة',
    support: 'الدعم والمساعدة',
    contact: 'تواصل معنا',
    rights: '© 2025 ماركيت سكوب. جميع الحقوق محفوظة.',
    privacy: 'سياسة الخصوصية',
    terms: 'شروط الخدمة',
    landing: 'صفحة الهبوط'
  };

  return (
    <footer className="bg-[#071421] text-white pt-24 pb-10 mt-auto font-arabic border-t border-[#1E3A5F] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Section */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-white">
              Market<span className="text-[#3EC7E0]">Scope</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              {t.desc}
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" onClick={(e) => e.preventDefault()} className="w-10 h-10 rounded-full bg-[#0F2439] border border-[#1E3A5F] flex items-center justify-center text-gray-400 hover:bg-[#3EC7E0] hover:text-[#071421] hover:border-[#3EC7E0] transition-all duration-300 group">
                  <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-white relative inline-block">
              {t.products}
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[#3EC7E0] rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/products/ads-library" className="hover:text-[#3EC7E0] hover:translate-x-1 transition-all flex items-center gap-3"><span className="w-1.5 h-1.5 bg-[#3EC7E0] rounded-full"></span> {language === 'en' ? 'Ads Library' : 'مكتبة الإعلانات'}</Link></li>
              <li><Link to="/products/competitor-tracking" className="hover:text-[#3EC7E0] hover:translate-x-1 transition-all flex items-center gap-3"><span className="w-1.5 h-1.5 bg-[#3EC7E0] rounded-full"></span> {language === 'en' ? 'Competitor Tracking' : 'تتبع المنافسين'}</Link></li>
              <li><Link to="/products/influencers" className="hover:text-[#3EC7E0] hover:translate-x-1 transition-all flex items-center gap-3"><span className="w-1.5 h-1.5 bg-[#3EC7E0] rounded-full"></span> {language === 'en' ? 'Influencers' : 'المؤثرين'}</Link></li>
              <li><Link to="/products/price-monitor" className="hover:text-[#3EC7E0] hover:translate-x-1 transition-all flex items-center gap-3"><span className="w-1.5 h-1.5 bg-[#3EC7E0] rounded-full"></span> {language === 'en' ? 'Price Monitor' : 'مراقب الأسعار'}</Link></li>
              <li><Link to="/products/brand-health" className="hover:text-[#3EC7E0] hover:translate-x-1 transition-all flex items-center gap-3"><span className="w-1.5 h-1.5 bg-[#3EC7E0] rounded-full"></span> {language === 'en' ? 'Brand Health' : 'صحة العلامة'}</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-white relative inline-block">
              {t.quickLinks}
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[#3EC7E0] rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/pricing" className="hover:text-[#3EC7E0] hover:translate-x-1 transition-all flex items-center gap-2">{language === 'en' ? 'Pricing' : 'الأسعار'}</Link></li>
              <li><Link to="/about" className="hover:text-[#3EC7E0] hover:translate-x-1 transition-all flex items-center gap-2">{language === 'en' ? 'About Us' : 'من نحن'}</Link></li>
              <li><Link to="/contact" className="hover:text-[#3EC7E0] hover:translate-x-1 transition-all flex items-center gap-2">{language === 'en' ? 'Contact Support' : 'الدعم الفني'}</Link></li>
              <li><Link to="/landing" className="hover:text-[#3EC7E0] hover:translate-x-1 transition-all flex items-center gap-2 text-[#3EC7E0] font-bold"><ExternalLink className="w-3 h-3" /> {t.landing}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-white relative inline-block">
              {t.contact}
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[#3EC7E0] rounded-full"></span>
            </h4>
            <ul className="space-y-5 text-gray-400 text-sm">
              <li className="flex items-start gap-4 group">
                <div className="w-8 h-8 rounded bg-[#0F2439] border border-[#1E3A5F] flex items-center justify-center text-[#3EC7E0] group-hover:border-[#3EC7E0] transition-colors shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="mt-1">{language === 'en' ? 'Khartoum 2, Khartoum, Sudan' : 'الخرطوم 2، الخرطوم، السودان'}</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-8 h-8 rounded bg-[#0F2439] border border-[#1E3A5F] flex items-center justify-center text-[#3EC7E0] group-hover:border-[#3EC7E0] transition-colors shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <a href="mailto:info@marketscope.sd" className="hover:text-white transition-colors">info@marketscope.sd</a>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-8 h-8 rounded bg-[#0F2439] border border-[#1E3A5F] flex items-center justify-center text-[#3EC7E0] group-hover:border-[#3EC7E0] transition-colors shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <span dir="ltr">+249 123 456 789</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#1E3A5F] flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>{t.rights}</p>
          <div className="flex items-center gap-8">
            <Link to="/privacy-policy" className="hover:text-[#3EC7E0] transition-colors flex items-center gap-2">
              <Shield className="w-4 h-4" /> {t.privacy}
            </Link>
            <Link to="/terms" className="hover:text-[#3EC7E0] transition-colors flex items-center gap-2">
              <FileText className="w-4 h-4" /> {t.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
