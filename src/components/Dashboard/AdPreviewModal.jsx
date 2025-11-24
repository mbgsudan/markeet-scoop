
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Share2, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AdPreviewModal = ({ isOpen, onClose, ad }) => {
  if (!isOpen || !ad) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
            onClick={onClose}
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }} 
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-[#0F2439] border border-[#1E3A5F] rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl"
          >
             <button 
               onClick={onClose}
               className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
             >
               <X className="w-5 h-5" />
             </button>

             <div className="grid md:grid-cols-2 h-[600px] md:h-[500px]">
                {/* Media Section */}
                <div className="bg-black flex items-center justify-center relative">
                   <img-replace src={ad.thumbnail} alt={ad.title} className="w-full h-full object-contain" />
                   {ad.type === 'video' && (
                     <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-[#16E0F6]/90 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                           <Play className="w-6 h-6 text-[#071421] fill-current ml-1" />
                        </div>
                     </div>
                   )}
                </div>

                {/* Info Section */}
                <div className="p-6 md:p-8 overflow-y-auto flex flex-col">
                   <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                         <div className="w-12 h-12 rounded-lg bg-white p-1">
                            {/* Placeholder for brand logo */}
                            <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center font-bold text-gray-500">
                              {ad.brand[0]}
                            </div>
                         </div>
                         <div>
                            <h3 className="text-white font-bold text-lg">{ad.brand}</h3>
                            <p className="text-[#16E0F6] text-xs">{ad.platform} • {ad.date}</p>
                         </div>
                      </div>
                      <Button size="sm" variant="outline" className="border-[#1E3A5F] text-gray-300">
                        <Heart className="w-4 h-4" />
                      </Button>
                   </div>

                   <h2 className="text-xl font-bold text-white mb-4">{ad.title}</h2>
                   <p className="text-gray-400 text-sm leading-relaxed mb-6">{ad.description}</p>

                   <div className="grid grid-cols-3 gap-4 mb-8">
                      <div className="bg-[#071421] p-3 rounded-xl border border-[#1E3A5F] text-center">
                         <p className="text-white font-bold">{ad.reach}</p>
                         <p className="text-xs text-gray-500">Reach</p>
                      </div>
                      <div className="bg-[#071421] p-3 rounded-xl border border-[#1E3A5F] text-center">
                         <p className="text-[#16E0F6] font-bold">{ad.engagement}</p>
                         <p className="text-xs text-gray-500">Engagement</p>
                      </div>
                      <div className="bg-[#071421] p-3 rounded-xl border border-[#1E3A5F] text-center">
                         <p className="text-white font-bold">{ad.views}</p>
                         <p className="text-xs text-gray-500">Views</p>
                      </div>
                   </div>

                   <div className="mt-auto flex gap-3">
                      <Button className="flex-1 bg-[#16E0F6] hover:bg-[#2EA3F2] text-[#071421] font-bold">
                         View Full Analysis
                      </Button>
                      <Button variant="outline" className="border-[#1E3A5F] text-white">
                         <Share2 className="w-4 h-4" />
                      </Button>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AdPreviewModal;
