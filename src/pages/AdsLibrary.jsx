
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Search, Filter, Heart, MapPin, Tag, ChevronRight, ChevronLeft, X } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { AdCardSkeleton } from '@/components/Skeletons';

const AdCard = ({ ad, index, handleFavorite }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index }}
      className="bg-[#1A1F25] rounded-xl overflow-hidden transition-all duration-300 shadow-lg hover:shadow-[#0094FF]/10 group border border-white/5 hover:border-[#42FFB6]/30 hover:-translate-y-1 flex flex-col"
    >
      <div className="aspect-video bg-black relative overflow-hidden">
        <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={ad.title} src={ad.image} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-3 right-3 flex items-center gap-2">
          <span className="bg-[#0A2540]/90 backdrop-blur-md px-2 py-1 text-xs rounded-md text-white border border-white/10">{ad.platform}</span>
        </div>
        <Button onClick={handleFavorite} variant="outline" size="icon" className="absolute top-3 left-3 h-8 w-8 bg-[#0A2540]/50 border-white/10 hover:bg-[#42FFB6] hover:text-[#0A2540] hover:border-[#42FFB6] transition-colors">
          <Heart className="w-4 h-4" />
        </Button>
      </div>
      <div className="p-4 md:p-5 flex flex-col flex-1">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-white p-1 flex-shrink-0 flex items-center justify-center overflow-hidden">
             <img className="w-full h-full object-contain" alt={`${ad.company} logo`} src={ad.logo} />
          </div>
          <div>
            <h3 className="font-bold leading-tight text-white group-hover:text-[#42FFB6] transition-colors line-clamp-1">{ad.title}</h3>
            <p className="text-sm text-white/60">{ad.company}</p>
          </div>
        </div>
        <p className="text-sm text-white/70 mb-4 line-clamp-2 h-10">{ad.description}</p>
        <div className="grid grid-cols-2 gap-3 text-xs text-white/60 mb-4">
          <div className="flex items-center gap-1.5"><Tag className="w-3.5 h-3.5 text-[#42FFB6]" /><span>{ad.sector}</span></div>
          <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#42FFB6]" /><span>{ad.region}</span></div>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-4 mt-auto">
          <div className="bg-[#0A2540] p-2 rounded-lg border border-white/5 text-center">
            <div className="text-[10px] text-white/60 mb-0.5 uppercase tracking-wider">Engagement</div>
            <div className="font-bold text-[#42FFB6] text-sm">{ad.engagement}</div>
          </div>
          <div className="bg-[#0A2540] p-2 rounded-lg border border-white/5 text-center">
            <div className="text-[10px] text-white/60 mb-0.5 uppercase tracking-wider">Reach</div>
            <div className="font-bold bg-gradient-to-r from-[#0094FF] to-[#00D1FF] bg-clip-text text-transparent text-sm">{ad.reach}</div>
          </div>
        </div>
        <Link to={`/ad/${ad.id}`} className="w-full">
          <Button className="w-full bg-gradient-to-r from-[#0094FF] to-[#00D1FF] hover:opacity-90 text-white font-semibold h-12 md:h-10 shadow-lg shadow-blue-500/20 text-base md:text-sm">
            View Details
          </Button>
        </Link>
      </div>
    </motion.div>
  );
};

const AdsLibrary = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleFavorite = (e) => {
    e.stopPropagation();
    e.preventDefault();
    toast({ title: 'Added to favorites!' });
  };

  const platforms = ["All", "Facebook", "Instagram", "TikTok", "X"];
  const sectors = ["All", "Telecom", "Banks", "Food", "E-commerce", "Education", "Logistics", "Retail"];
  const regions = ["All Sudan", "Khartoum", "Gezira", "Darfur", "Red Sea"];

  const mainAds = [
    { id: 1, company: 'Zain Sudan', title: 'Zain Ultra Bundle', description: 'Unlimited internet for everyone.', platform: 'Facebook', sector: 'Telecom', region: 'Khartoum', engagement: '18.2K', reach: '450K', image: 'https://images.unsplash.com/photo-1603791440384-56cd371ee9a7', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Zain_Logo.png' },
    { id: 2, company: 'MTN', title: 'Momo Pay', description: 'Easy payments everywhere.', platform: 'Instagram', sector: 'Telecom', region: 'All Sudan', engagement: '15.9K', reach: '380K', image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/MTN_Logo.svg' },
    { id: 3, company: 'Bank of Khartoum', title: 'Digital Banking', description: 'Bankak app updates.', platform: 'Facebook', sector: 'Banks', region: 'Khartoum', engagement: '14.5K', reach: '350K', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d', logo: 'https://upload.wikimedia.org/wikipedia/en/7/73/Bank_of_Khartoum_logo.png' },
    { id: 4, company: 'DAL Food', title: 'Fresh Market', description: 'Quality you can trust.', platform: 'Instagram', sector: 'Food', region: 'All Sudan', engagement: '13.2K', reach: '310K', image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c47', logo: 'https://horizons-cdn.hostinger.com/063d55ae-4971-4283-9e3e-8986e7454d80/06f2d2446702c2e02a11b93de7c71e8c.png' },
    { id: 5, company: 'Morouj', title: 'Food Promo', description: 'Discount on selected items.', platform: 'Instagram', sector: 'Food', region: 'Gezira', engagement: '9.8K', reach: '210K', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e', logo: 'https://www.morouj.com/images/logo.png' },
    { id: 6, company: 'Harir Tea', title: 'New Packaging', description: 'Same great taste, new look.', platform: 'X', sector: 'Food', region: 'All Sudan', engagement: '8.2K', reach: '180K', image: 'https://images.unsplash.com/photo-1514997130083-9b7e3d0293d2', logo: 'https://horizons-cdn.hostinger.com/063d55ae-4971-4283-9e3e-8986e7454d80/f19f8876ce5784f063a286c1d6150a53.png' },
  ];

  return (
    <>
      <Helmet>
        <title>{t.adsLibrary.title} - Markeet Scope</title>
      </Helmet>

      <div className="min-h-screen pb-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8 md:mb-12">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-4 text-white">{t.adsLibrary.title}</h1>
          <p className="text-base md:text-xl text-white/70 max-w-3xl mx-auto px-4">{t.adsLibrary.subtitle}</p>
        </motion.div>

        {/* Mobile Filters Toggle */}
        <div className="md:hidden mb-6 px-2">
          <Button 
            onClick={() => setShowFilters(!showFilters)} 
            variant="outline" 
            className="w-full h-12 border-white/10 text-white bg-[#1A1F25]"
          >
            {showFilters ? <X className="w-5 h-5 mr-2" /> : <Filter className="w-5 h-5 mr-2" />}
            {t.adsLibrary.filters}
          </Button>
        </div>

        <AnimatePresence>
          {(showFilters || window.innerWidth >= 768) && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-[#1A1F25] rounded-xl p-4 md:p-6 mb-8 md:mb-12 border border-white/5 shadow-xl md:block"
            >
              <div className="hidden md:flex items-center gap-3 mb-6">
                <Filter className="w-5 h-5 text-[#42FFB6]" />
                <h3 className="text-lg font-semibold text-white">{t.adsLibrary.filters}</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="relative md:col-span-2 lg:col-span-1">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                  <input type="text" placeholder={t.adsLibrary.search} className="w-full bg-[#0A2540] rounded-lg pr-10 pl-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-[#42FFB6] border border-white/10 transition-colors h-12 md:h-auto"/>
                </div>
                <select className="w-full bg-[#0A2540] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#42FFB6] border border-white/10 transition-colors h-12 md:h-auto appearance-none">{platforms.map(p => <option key={p}>{p}</option>)}</select>
                <select className="w-full bg-[#0A2540] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#42FFB6] border border-white/10 transition-colors h-12 md:h-auto appearance-none">{sectors.map(s => <option key={s}>{s}</option>)}</select>
                <select className="w-full bg-[#0A2540] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#42FFB6] border border-white/10 transition-colors h-12 md:h-auto appearance-none">{regions.map(r => <option key={r}>{r}</option>)}</select>
                <input type="date" className="w-full bg-[#0A2540] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#42FFB6] border border-white/10 transition-colors h-12 md:h-auto" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <h2 className="text-xl md:text-3xl font-bold mb-4 md:mb-6 text-white px-2 md:px-0">{t.adsLibrary.allAds}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {loading 
              ? Array(4).fill(0).map((_, i) => <AdCardSkeleton key={i} />)
              : mainAds.map((ad, index) => (
                <AdCard key={ad.id} ad={ad} index={index} handleFavorite={handleFavorite} />
              ))
            }
          </div>
          <div className="mt-8 md:mt-12 flex justify-center">
              <Button variant="outline" className="border-white/10 text-white hover:bg-white/5 px-8 h-12 w-full md:w-auto text-base">Load More Ads</Button>
          </div>
        </motion.section>
      </div>
    </>
  );
};

export default AdsLibrary;
