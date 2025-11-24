
import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Search, Filter, ArrowUpDown, Video, Image as ImageIcon, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdCard from '@/components/Dashboard/AdCard';
import AdPreviewModal from '@/components/Dashboard/AdPreviewModal';

const AdsLibraryModule = () => {
  const { language } = useLanguage();
  const [selectedAd, setSelectedAd] = useState(null);
  const [filterType, setFilterType] = useState('all');

  // Placeholder Data
  const adsData = [
    { id: 1, brand: "Zain Sudan", title: "Unlimited 4G Offer", platform: "Facebook", date: "2025-11-20", type: "video", duration: "0:45", thumbnail: "https://source.unsplash.com/featured/?telecom", reach: "1.2M", engagement: "8.5%", views: "450K", description: "Experience the fastest 4G LTE network in Khartoum. Subscribe now and get double data.", rating: 4.8 },
    { id: 2, brand: "MTN Sudan", title: "Back to School Bundle", platform: "Instagram", date: "2025-11-18", type: "image", thumbnail: "https://source.unsplash.com/featured/?student", reach: "850K", engagement: "6.2%", views: "320K", description: "Special data packages for students. Stay connected to your studies.", rating: 4.5 },
    { id: 3, brand: "Bank of Khartoum", title: "Bankak App Update", platform: "Facebook", date: "2025-11-15", type: "video", duration: "1:20", thumbnail: "https://source.unsplash.com/featured/?banking", reach: "2.1M", engagement: "12%", views: "900K", description: "The new Bankak app features are here. Transfer money instantly with zero fees.", rating: 4.9 },
    { id: 4, brand: "Alsoug.com", title: "Sell Your Car Fast", platform: "TikTok", date: "2025-11-21", type: "video", duration: "0:30", thumbnail: "https://source.unsplash.com/featured/?car", reach: "500K", engagement: "9.1%", views: "200K", description: "List your car on Alsoug and find a buyer in 24 hours.", rating: 4.2 },
    { id: 5, brand: "Sudani", title: "Business Solutions", platform: "LinkedIn", date: "2025-11-10", type: "image", thumbnail: "https://source.unsplash.com/featured/?office", reach: "300K", engagement: "4.5%", views: "120K", description: "Enterprise internet solutions for growing companies.", rating: 4.0 },
    { id: 6, brand: "Tirhal", title: "Ride with Comfort", platform: "Facebook", date: "2025-11-19", type: "image", thumbnail: "https://source.unsplash.com/featured/?taxi", reach: "1.5M", engagement: "7.8%", views: "600K", description: "Safe and reliable rides across the capital. Download Tirhal now.", rating: 4.6 },
  ];

  const filteredAds = filterType === 'all' ? adsData : adsData.filter(ad => ad.type === filterType);

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">{language === 'en' ? 'Ads Library' : 'مكتبة الإعلانات'}</h1>
          <p className="text-gray-400">{language === 'en' ? 'Browse and analyze over 45,000+ Sudanese ads' : 'تصفح وحلل أكثر من 45,000 إعلان سوداني'}</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" className="bg-[#0F2439] border-[#1E3A5F] text-white hover:bg-[#1E3A5F]">
              <Layers className="w-4 h-4 mr-2" /> {language === 'en' ? 'Export Report' : 'تصدير تقرير'}
           </Button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-[#0F2439] border border-[#1E3A5F] p-4 rounded-xl flex flex-col md:flex-row gap-4 justify-between">
        <div className="flex items-center bg-[#071421] border border-[#1E3A5F] rounded-lg px-3 py-2 flex-1 max-w-md">
          <Search className="w-5 h-5 text-gray-400 ml-2" />
          <input 
            type="text" 
            placeholder={language === 'en' ? 'Search brands, keywords...' : 'ابحث عن علامات تجارية، كلمات مفتاحية...'}
            className="bg-transparent border-none outline-none text-white text-sm w-full mx-2"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
           <Button 
             variant={filterType === 'all' ? "default" : "outline"} 
             onClick={() => setFilterType('all')}
             className={filterType === 'all' ? "bg-[#16E0F6] text-[#071421] hover:bg-[#16E0F6]/90" : "border-[#1E3A5F] bg-transparent text-gray-400 hover:text-white"}
           >
             {language === 'en' ? 'All' : 'الكل'}
           </Button>
           <Button 
             variant={filterType === 'video' ? "default" : "outline"} 
             onClick={() => setFilterType('video')}
             className={filterType === 'video' ? "bg-[#16E0F6] text-[#071421] hover:bg-[#16E0F6]/90" : "border-[#1E3A5F] bg-transparent text-gray-400 hover:text-white"}
           >
             <Video className="w-4 h-4 mr-2" /> {language === 'en' ? 'Videos' : 'فيديو'}
           </Button>
           <Button 
             variant={filterType === 'image' ? "default" : "outline"} 
             onClick={() => setFilterType('image')}
             className={filterType === 'image' ? "bg-[#16E0F6] text-[#071421] hover:bg-[#16E0F6]/90" : "border-[#1E3A5F] bg-transparent text-gray-400 hover:text-white"}
           >
             <ImageIcon className="w-4 h-4 mr-2" /> {language === 'en' ? 'Images' : 'صور'}
           </Button>
           <div className="w-[1px] h-full bg-[#1E3A5F] mx-2 hidden md:block"></div>
           <Button variant="outline" className="border-[#1E3A5F] bg-transparent text-gray-400 hover:text-white">
             <Filter className="w-4 h-4 mr-2" /> {language === 'en' ? 'More Filters' : 'تصفية'}
           </Button>
           <Button variant="outline" className="border-[#1E3A5F] bg-transparent text-gray-400 hover:text-white">
             <ArrowUpDown className="w-4 h-4 mr-2" /> {language === 'en' ? 'Sort' : 'ترتيب'}
           </Button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAds.map((ad) => (
           <AdCard key={ad.id} ad={ad} onView={setSelectedAd} language={language} />
        ))}
      </div>

      {/* Preview Modal */}
      <AdPreviewModal isOpen={!!selectedAd} onClose={() => setSelectedAd(null)} ad={selectedAd} />
    </div>
  );
};

export default AdsLibraryModule;
