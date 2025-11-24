
import React from 'react';
import { motion } from 'framer-motion';
import { Users, MessageCircle, TrendingUp, Star, Mail, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const InfluencerCard = ({ influencer, language }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-[#0F2439] rounded-xl p-5 border border-[#1E3A5F] hover:border-[#16E0F6] transition-all group flex flex-col h-full relative"
    >
      <div className="absolute top-3 right-3 bg-[#16E0F6]/10 text-[#16E0F6] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16E0F6]/20">
        {influencer.category}
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 rounded-full p-1 bg-gradient-to-br from-[#16E0F6] to-[#2EA3F2]">
          <img-replace src={influencer.image} alt={influencer.name} className="w-full h-full rounded-full object-cover border-2 border-[#0F2439]" />
        </div>
        <div>
          <h3 className="text-white font-bold text-lg leading-tight">{influencer.name}</h3>
          <div className="flex items-center gap-1 text-gray-400 text-xs mt-1">
            <span className={`w-2 h-2 rounded-full ${influencer.platform === 'Instagram' ? 'bg-pink-500' : influencer.platform === 'TikTok' ? 'bg-black border border-gray-600' : 'bg-red-500'}`}></span>
            {influencer.platform}
          </div>
          <div className="flex items-center gap-1 text-yellow-400 text-xs mt-1">
             <Star className="w-3 h-3 fill-current" /> {influencer.rating}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-[#071421] p-2 rounded-lg border border-[#1E3A5F] text-center">
           <Users className="w-4 h-4 text-[#16E0F6] mx-auto mb-1" />
           <p className="text-white font-bold text-sm">{influencer.followers}</p>
           <p className="text-[10px] text-gray-500">{language === 'en' ? 'Followers' : 'متابعين'}</p>
        </div>
        <div className="bg-[#071421] p-2 rounded-lg border border-[#1E3A5F] text-center">
           <TrendingUp className="w-4 h-4 text-green-400 mx-auto mb-1" />
           <p className="text-white font-bold text-sm">{influencer.engagement}</p>
           <p className="text-[10px] text-gray-500">{language === 'en' ? 'Engagement' : 'تفاعل'}</p>
        </div>
      </div>

      <div className="mt-auto space-y-2">
        <Link to={`/dashboard/influencers/${influencer.id}`} className="block">
           <Button className="w-full h-9 text-xs bg-[#1E3A5F] hover:bg-[#16E0F6] hover:text-[#071421] text-white border-none gap-2">
             <ExternalLink className="w-3 h-3" />
             {language === 'en' ? 'View Profile' : 'عرض الملف'}
           </Button>
        </Link>
        <Button variant="outline" className="w-full h-9 text-xs border-[#1E3A5F] text-gray-300 hover:text-white bg-transparent gap-2">
          <Mail className="w-3 h-3" />
          {language === 'en' ? 'Contact' : 'تواصل'}
        </Button>
      </div>
    </motion.div>
  );
};

export default InfluencerCard;
