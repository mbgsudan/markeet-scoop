
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const ProductCard = ({ icon: Icon, title, description, link, delay = 0 }) => {
  const { language } = useLanguage();

  return (
    <Link to={link} className="block h-full">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay }}
        className="bg-[#0F2439] rounded-2xl p-6 border border-[#1E3A5F] hover:border-[#16E0F6] hover:-translate-y-1 transition-all group h-full flex flex-col relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-16 bg-[#16E0F6]/5 blur-3xl -translate-y-1/2 translate-x-1/2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>

        <div className="mb-5 flex items-center justify-between relative z-10">
          <div className="w-12 h-12 rounded-xl bg-[#16E0F6]/10 flex items-center justify-center text-[#16E0F6] group-hover:bg-[#16E0F6] group-hover:text-[#071421] transition-all">
            <Icon className="w-6 h-6" />
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-white mb-2 relative z-10">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow relative z-10">{description}</p>
        
        <div className="mt-auto flex items-center text-xs font-bold text-[#16E0F6] uppercase tracking-wider group/btn">
          <span className="mr-2">{language === 'en' ? 'Explore' : 'استكشف'}</span>
          <ArrowRight className={`w-4 h-4 transition-transform group-hover/btn:translate-x-1 ${language === 'ar' ? 'rotate-180 group-hover/btn:-translate-x-1' : ''}`} />
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;
