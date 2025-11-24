
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Instagram, Youtube, Mail, Phone, Users, Eye, MessageSquare, DollarSign, Star, MapPin } from 'lucide-react';
import KPIMetricsSection from '@/components/Dashboard/KPIMetricsSection';
import AIAnalysisSection from '@/components/Dashboard/AIAnalysisSection';
import CampaignsHistoryTable from '@/components/Dashboard/CampaignsHistoryTable';

const InfluencerDetailsPage = () => {
  const { id } = useParams();
  const { language } = useLanguage();

  // Placeholder Data
  const influencer = {
    id,
    name: "Maha Jaafar",
    category: "Lifestyle & Humor",
    location: "Khartoum / Dubai",
    avatar: "https://source.unsplash.com/featured/?portrait,woman",
    platforms: { instagram: "1.2M", youtube: "850K", tiktok: "500K" },
    kpis: [
      { label: "Total Followers", value: "2.5M", icon: Users, trend: "+5K", trendDirection: "up" },
      { label: "Avg Engagement", value: "5.4%", icon: Star, trend: "+0.2%", trendDirection: "up" },
      { label: "Avg Views", value: "450K", icon: Eye, trend: "+12%", trendDirection: "up" },
      { label: "Avg Comments", value: "3.2K", icon: MessageSquare, trend: "-5%", trendDirection: "down" },
      { label: "Price Range", value: "$2k - $5k", icon: DollarSign, trend: "Stable", trendDirection: "neutral" },
    ],
    demographics: { male: 45, female: 55, topCities: ["Khartoum", "Omdurman", "Dubai"] },
    campaigns: [
      { name: "Ramadan 2024", brand: "Zain Sudan", results: "1.5M Views", engagement: "6.8%", date: "Mar 2024" },
      { name: "Summer Refresh", brand: "Coca-Cola", results: "800K Views", engagement: "4.2%", date: "Jun 2024" },
      { name: "App Launch", brand: "Alsoug", results: "400K Views", engagement: "5.1%", date: "Sep 2024" },
    ],
    aiAnalysis: {
      strengths: [
        "High trust factor among Sudanese youth.",
        "Consistent high production value content.",
        "Strong cross-platform presence (IG + YT)."
      ],
      weaknesses: [
        "Slightly lower engagement on sponsored posts vs organic.",
        "Irregular posting schedule."
      ],
      recommendations: [
        "Ideal for brand awareness campaigns.",
        "Best used for long-form storytelling formats.",
        "Combine with micro-influencers for broader reach."
      ]
    },
    contact: {
      email: "contact@mahajaafar.com",
      phone: "+971 50 123 4567",
      agent: "Middle East Talents"
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Nav */}
      <Link to="/dashboard/influencers">
        <Button variant="ghost" className="text-gray-400 hover:text-white pl-0 gap-2">
          <ArrowLeft className={`w-4 h-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
          {language === 'en' ? 'Back to Influencers' : 'عودة للمؤثرين'}
        </Button>
      </Link>

      {/* Header Profile */}
      <div className="bg-[#0F2439] border border-[#1E3A5F] rounded-2xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-r from-[#16E0F6]/20 to-purple-600/20"></div>
        
        <div className="relative flex flex-col md:flex-row items-end gap-6">
          <div className="w-32 h-32 rounded-full p-1 bg-[#0F2439] -mt-10 md:mt-0 z-10">
            <img-replace src={influencer.avatar} alt={influencer.name} className="w-full h-full rounded-full object-cover border-4 border-[#0F2439]" />
          </div>
          
          <div className="flex-1 mb-2">
            <h1 className="text-3xl font-bold text-white">{influencer.name}</h1>
            <div className="flex items-center gap-4 text-gray-400 mt-1">
              <span className="bg-[#16E0F6]/10 text-[#16E0F6] px-2 py-0.5 rounded text-sm font-bold">{influencer.category}</span>
              <span className="flex items-center gap-1 text-sm"><MapPin className="w-4 h-4" /> {influencer.location}</span>
            </div>
          </div>

          <div className="flex gap-3 mb-2">
            <Button className="bg-[#16E0F6] text-[#071421] hover:bg-[#2EA3F2] font-bold gap-2">
              <Mail className="w-4 h-4" /> Contact
            </Button>
            <div className="flex gap-2">
               <div className="w-10 h-10 bg-[#071421] rounded-lg border border-[#1E3A5F] flex items-center justify-center text-pink-500 hover:border-pink-500 transition-colors cursor-pointer">
                  <Instagram className="w-5 h-5" />
               </div>
               <div className="w-10 h-10 bg-[#071421] rounded-lg border border-[#1E3A5F] flex items-center justify-center text-red-500 hover:border-red-500 transition-colors cursor-pointer">
                  <Youtube className="w-5 h-5" />
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <KPIMetricsSection metrics={influencer.kpis} color="#A855F7" />

      <div className="grid lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 space-y-8">
            {/* Campaigns History */}
            <CampaignsHistoryTable campaigns={influencer.campaigns} />
            
            {/* AI Analysis */}
            <AIAnalysisSection analysis={influencer.aiAnalysis} />
         </div>

         {/* Sidebar Stats */}
         <div className="space-y-6">
            <div className="bg-[#0F2439] border border-[#1E3A5F] rounded-xl p-6">
               <h3 className="text-white font-bold mb-4 border-b border-[#1E3A5F] pb-2">Demographics</h3>
               
               <div className="flex items-center gap-2 mb-4">
                  <div className="h-2 flex-1 bg-blue-500 rounded-l-full relative group">
                     <span className="absolute -top-6 left-0 text-xs text-blue-400 font-bold">Male {influencer.demographics.male}%</span>
                  </div>
                  <div className="h-2 flex-1 bg-pink-500 rounded-r-full relative group">
                     <span className="absolute -top-6 right-0 text-xs text-pink-400 font-bold">Female {influencer.demographics.female}%</span>
                  </div>
               </div>
               
               <div className="space-y-2">
                  <p className="text-xs text-gray-400 uppercase">Top Locations</p>
                  {influencer.demographics.topCities.map((city, i) => (
                     <div key={i} className="flex justify-between text-sm">
                        <span className="text-white">{city}</span>
                        <div className="w-20 h-1.5 bg-[#071421] rounded-full mt-1.5">
                           <div className="h-full bg-[#16E0F6]" style={{ width: `${80 - (i*20)}%` }}></div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>

            <div className="bg-[#0F2439] border border-[#1E3A5F] rounded-xl p-6">
               <h3 className="text-white font-bold mb-4 border-b border-[#1E3A5F] pb-2">Contact Info</h3>
               <div className="space-y-4">
                  <div className="flex items-start gap-3">
                     <Mail className="w-5 h-5 text-[#16E0F6]" />
                     <div>
                        <p className="text-xs text-gray-500">Email</p>
                        <p className="text-white text-sm">{influencer.contact.email}</p>
                     </div>
                  </div>
                  <div className="flex items-start gap-3">
                     <Phone className="w-5 h-5 text-[#16E0F6]" />
                     <div>
                        <p className="text-xs text-gray-500">WhatsApp</p>
                        <p className="text-white text-sm">{influencer.contact.phone}</p>
                     </div>
                  </div>
                  <div className="flex items-start gap-3">
                     <Users className="w-5 h-5 text-[#16E0F6]" />
                     <div>
                        <p className="text-xs text-gray-500">Representation</p>
                        <p className="text-white text-sm">{influencer.contact.agent}</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default InfluencerDetailsPage;
