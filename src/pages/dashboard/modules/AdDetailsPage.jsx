
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download, Share2, Play, Eye, MessageCircle, Heart, Share } from 'lucide-react';
import KPIMetricsSection from '@/components/Dashboard/KPIMetricsSection';
import AIAnalysisSection from '@/components/Dashboard/AIAnalysisSection';

const AdDetailsPage = () => {
  const { id } = useParams();
  const { language } = useLanguage();

  // Placeholder data - normally fetched via ID
  const ad = {
    id,
    brand: "Zain Sudan",
    title: "Unlimited 4G Offer Summer 2025",
    platform: "Facebook",
    region: "Khartoum, Gezira",
    audience: "Youth (18-34), Tech Savvy",
    spend: "$5,000 - $8,000",
    cta: "Sign Up",
    duration: "0:45",
    date: "2025-11-20",
    thumbnail: "https://source.unsplash.com/featured/?telecom",
    type: "video",
    description: "Experience the fastest 4G LTE network in Khartoum. Subscribe now and get double data for the first 3 months. Limited time offer.",
    kpis: [
      { label: "Reach", value: "1.2M", icon: Eye, trend: "+12%", trendDirection: "up" },
      { label: "Engagement", value: "8.5%", icon: Heart, trend: "+2%", trendDirection: "up" },
      { label: "Comments", value: "2,340", icon: MessageCircle, trend: "+50", trendDirection: "up" },
      { label: "Shares", value: "850", icon: Share, trend: "+10%", trendDirection: "up" },
    ],
    aiAnalysis: {
      strengths: [
        "Strong visual hook in the first 3 seconds.",
        "Clear value proposition with 'Double Data' offer.",
        "Excellent use of brand colors for recall."
      ],
      weaknesses: [
        "Audio quality is slightly low in the voiceover.",
        "Call to action appears too late in the video."
      ],
      recommendations: [
        "Add subtitles for users watching without sound.",
        "Retarget viewers who watched >50% with a static image ad."
      ]
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <Link to="/dashboard/ads-library">
          <Button variant="ghost" className="text-gray-400 hover:text-white pl-0 gap-2">
            <ArrowLeft className={`w-4 h-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
            {language === 'en' ? 'Back to Library' : 'عودة للمكتبة'}
          </Button>
        </Link>
        <div className="flex gap-2">
          <Button variant="outline" className="border-[#1E3A5F] text-white hover:bg-[#1E3A5F]">
            <Share2 className="w-4 h-4 mr-2" /> {language === 'en' ? 'Share' : 'مشاركة'}
          </Button>
          <Button className="bg-[#16E0F6] text-[#071421] hover:bg-[#2EA3F2]">
            <Download className="w-4 h-4 mr-2" /> {language === 'en' ? 'Export Report' : 'تصدير تقرير'}
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left: Media & Info */}
        <div className="lg:col-span-2 space-y-8">
           {/* Media Player */}
           <div className="bg-black rounded-2xl overflow-hidden aspect-video relative group border border-[#1E3A5F]">
              <img-replace src={ad.thumbnail} alt={ad.title} className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-20 h-20 bg-[#16E0F6]/90 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg shadow-[#16E0F6]/20">
                    <Play className="w-8 h-8 text-[#071421] fill-current ml-1" />
                 </div>
              </div>
           </div>

           {/* KPI Section */}
           <KPIMetricsSection metrics={ad.kpis} />

           {/* AI Analysis */}
           <AIAnalysisSection analysis={ad.aiAnalysis} />
        </div>

        {/* Right: Sidebar Info */}
        <div className="space-y-6">
           <div className="bg-[#0F2439] border border-[#1E3A5F] rounded-xl p-6">
              <div className="flex items-center gap-4 mb-6 border-b border-[#1E3A5F] pb-6">
                 <div className="w-16 h-16 rounded-xl bg-white p-1">
                    <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center text-2xl font-bold text-gray-400">
                       {ad.brand[0]}
                    </div>
                 </div>
                 <div>
                    <h2 className="text-xl font-bold text-white">{ad.brand}</h2>
                    <p className="text-[#16E0F6]">{ad.platform}</p>
                 </div>
              </div>

              <div className="space-y-4">
                 <div>
                    <p className="text-gray-500 text-xs uppercase mb-1">Ad Title</p>
                    <p className="text-white font-medium">{ad.title}</p>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-500 text-xs uppercase mb-1">Region</p>
                      <p className="text-white text-sm">{ad.region}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs uppercase mb-1">Date</p>
                      <p className="text-white text-sm">{ad.date}</p>
                    </div>
                 </div>
                 <div>
                    <p className="text-gray-500 text-xs uppercase mb-1">Target Audience</p>
                    <p className="text-white text-sm">{ad.audience}</p>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-500 text-xs uppercase mb-1">Est. Spend</p>
                      <p className="text-[#16E0F6] font-bold text-sm">{ad.spend}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs uppercase mb-1">CTA Button</p>
                      <span className="bg-[#1E3A5F] text-white px-2 py-1 rounded text-xs">{ad.cta}</span>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-[#0F2439] border border-[#1E3A5F] rounded-xl p-6">
              <h3 className="text-white font-bold mb-4">Related Ads</h3>
              <div className="space-y-3">
                 {[1, 2, 3].map(i => (
                    <div key={i} className="flex gap-3 items-center hover:bg-[#1E3A5F]/30 p-2 rounded-lg transition-colors cursor-pointer">
                       <div className="w-16 h-10 bg-gray-800 rounded overflow-hidden">
                          <img-replace src={`https://source.unsplash.com/featured/?ad,${i}`} alt="Related" className="w-full h-full object-cover" />
                       </div>
                       <div>
                          <p className="text-white text-sm font-medium line-clamp-1">Summer Special Offer {i}</p>
                          <p className="text-gray-500 text-xs">2 days ago</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdDetailsPage;
