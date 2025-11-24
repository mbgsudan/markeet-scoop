
import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Search, Filter, ArrowUpDown, Instagram, Youtube, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import InfluencerCard from '@/components/Dashboard/InfluencerCard';

const InfluencersModule = () => {
  const { language } = useLanguage();
  const [filterCategory, setFilterCategory] = useState('all');

  const influencersData = [
    { id: 1, name: "Maha Jaafar", platform: "Instagram", followers: "1.2M", engagement: "5.4%", category: "Lifestyle", rating: 5.0, image: "https://source.unsplash.com/featured/?woman,portrait" },
    { id: 2, name: "Khalid Niyaz", platform: "YouTube", followers: "850K", engagement: "8.2%", category: "Comedy", rating: 4.8, image: "https://source.unsplash.com/featured/?man,smile" },
    { id: 3, name: "Sudan Foodies", platform: "Instagram", followers: "450K", engagement: "4.1%", category: "Food", rating: 4.5, image: "https://source.unsplash.com/featured/?food" },
    { id: 4, name: "Tech Sudan", platform: "YouTube", followers: "300K", engagement: "6.5%", category: "Tech", rating: 4.7, image: "https://source.unsplash.com/featured/?technology" },
    { id: 5, name: "Sarah Makeup", platform: "TikTok", followers: "2.1M", engagement: "3.2%", category: "Beauty", rating: 4.6, image: "https://source.unsplash.com/featured/?makeup" },
    { id: 6, name: "Ali Gamer", platform: "YouTube", followers: "600K", engagement: "12.5%", category: "Gaming", rating: 4.9, image: "https://source.unsplash.com/featured/?gamer" },
    { id: 7, name: "Travel with Ahmed", platform: "Instagram", followers: "180K", engagement: "5.8%", category: "Travel", rating: 4.3, image: "https://source.unsplash.com/featured/?travel" },
    { id: 8, name: "Sudanese Fashion", platform: "TikTok", followers: "900K", engagement: "4.5%", category: "Fashion", rating: 4.4, image: "https://source.unsplash.com/featured/?fashion" },
  ];

  const filteredInfluencers = filterCategory === 'all' ? influencersData : influencersData.filter(inf => inf.category === filterCategory);

  return (
    <div className="space-y-8">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">{language === 'en' ? 'Influencers' : 'المؤثرين'}</h1>
          <p className="text-gray-400">{language === 'en' ? 'Connect with top Sudanese content creators' : 'تواصل مع أفضل صناع المحتوى السودانيين'}</p>
        </div>
        <Button className="bg-[#16E0F6] hover:bg-[#2EA3F2] text-[#071421] font-bold">
           {language === 'en' ? 'Campaign Manager' : 'مدير الحملات'}
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-[#0F2439] border border-[#1E3A5F] p-4 rounded-xl flex flex-col md:flex-row gap-4 justify-between">
        <div className="flex items-center bg-[#071421] border border-[#1E3A5F] rounded-lg px-3 py-2 flex-1 max-w-md">
          <Search className="w-5 h-5 text-gray-400 ml-2" />
          <input 
            type="text" 
            placeholder={language === 'en' ? 'Find influencers...' : 'ابحث عن مؤثرين...'}
            className="bg-transparent border-none outline-none text-white text-sm w-full mx-2"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {['all', 'Lifestyle', 'Tech', 'Food', 'Comedy'].map(cat => (
            <Button
               key={cat}
               variant={filterCategory === cat ? 'default' : 'outline'}
               onClick={() => setFilterCategory(cat)}
               className={filterCategory === cat ? "bg-[#16E0F6] text-[#071421] hover:bg-[#16E0F6]/90" : "border-[#1E3A5F] bg-transparent text-gray-400 hover:text-white"}
            >
               {cat === 'all' ? (language === 'en' ? 'All' : 'الكل') : cat}
            </Button>
          ))}
           <Button variant="outline" className="border-[#1E3A5F] bg-transparent text-gray-400 hover:text-white ml-auto">
             <Filter className="w-4 h-4 mr-2" /> {language === 'en' ? 'Filter' : 'تصفية'}
           </Button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredInfluencers.map(inf => (
          <InfluencerCard key={inf.id} influencer={inf} language={language} />
        ))}
      </div>
    </div>
  );
};

export default InfluencersModule;
