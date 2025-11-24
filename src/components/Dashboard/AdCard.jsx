
import React from 'react';
import { motion } from 'framer-motion';
import { Play, Image as ImageIcon, Eye, Heart, Share2, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const AdCard = ({ ad, onView, onDetails, language }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-[#0F2439] rounded-xl overflow-hidden border border-[#1E3A5F] hover:border-[#16E0F6] transition-all group flex flex-col h-full"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-black group-hover:opacity-90 transition-opacity cursor-pointer" onClick={() => onView(ad)}>
        <img-replace src={ad.thumbnail} alt={ad.title} className="w-full h-full object-cover opacity-80" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-12 h-12 rounded-full bg-[#16E0F6]/20 backdrop-blur-sm flex items-center justify-center border border-[#16E0F6]">
            {ad.type === 'video' ? <Play className="w-5 h-5 text-[#16E0F6] fill-current" /> : <Eye className="w-5 h-5 text-[#16E0F6]" />}
          </div>
        </div>
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur px-2 py-1 rounded text-xs text-white flex items-center gap-1">
           {ad.type === 'video' ? <Play className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}
           {ad.type === 'video' ? ad.duration : 'Image'}
        </div>
        <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur px-2 py-1 rounded text-xs text-white flex items-center gap-1">
           <Star className="w-3 h-3 text-yellow-400 fill-current" /> {ad.rating}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-2">
          <div>
             <p className="text-[#16E0F6] text-xs font-bold uppercase mb-0.5">{ad.platform}</p>
             <h3 className="text-white font-bold line-clamp-1">{ad.brand}</h3>
          </div>
          <span className="text-[10px] text-gray-500 bg-[#071421] px-2 py-1 rounded border border-[#1E3A5F]">{ad.date}</span>
        </div>
        
        <p className="text-gray-400 text-xs mb-4 line-clamp-2 flex-grow">{ad.description}</p>

        <div className="grid grid-cols-3 gap-2 border-t border-[#1E3A5F] pt-3 mb-4">
          <div className="text-center">
            <p className="text-[10px] text-gray-500 mb-0.5">{language === 'en' ? 'Reach' : 'الوصول'}</p>
            <p className="text-xs font-bold text-white">{ad.reach}</p>
          </div>
          <div className="text-center border-x border-[#1E3A5F]">
            <p className="text-[10px] text-gray-500 mb-0.5">{language === 'en' ? 'Engage' : 'تفاعل'}</p>
            <p className="text-xs font-bold text-[#16E0F6]">{ad.engagement}</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] text-gray-500 mb-0.5">{language === 'en' ? 'Views' : 'مشاهدات'}</p>
            <p className="text-xs font-bold text-white">{ad.views}</p>
          </div>
        </div>

        <div className="flex gap-2 mt-auto">
          <Button 
            onClick={() => onView(ad)} 
            variant="outline" 
            className="flex-1 h-8 text-xs bg-transparent border-[#1E3A5F] text-gray-300 hover:text-white hover:bg-[#1E3A5F]"
          >
            {language === 'en' ? 'Preview' : 'معاينة'}
          </Button>
          <Link to={`/dashboard/ads-library/${ad.id}`} className="flex-1">
            <Button className="w-full h-8 text-xs bg-[#1E3A5F] hover:bg-[#16E0F6] hover:text-[#071421] text-white border-none">
              {language === 'en' ? 'Details' : 'التفاصيل'}
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default AdCard;
