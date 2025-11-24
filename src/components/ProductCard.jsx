
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

const ProductCard = ({ title, description, icon: Icon, link, delay = 0 }) => {
  const { language } = useLanguage();

  return (
    <Link to={link} className="block h-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay }}
        whileHover={{ y: -10, scale: 1.02 }}
        className="bg-[#0F2439] rounded-2xl p-8 h-full border border-[#1E3A5F] hover:border-[#3EC7E0] shadow-lg hover:shadow-2xl hover:shadow-[#3EC7E0]/20 transition-all duration-300 flex flex-col group relative overflow-hidden"
      >
        {/* Hover Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#3EC7E0]/5 to-[#2EA3F2]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        <div className="w-14 h-14 rounded-xl bg-[#071421] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-[#1E3A5F] group-hover:border-[#3EC7E0] relative z-10">
          <Icon className="w-7 h-7 text-[#3EC7E0]" />
        </div>

        <h3 className="text-2xl font-bold text-white mb-3 relative z-10 group-hover:text-[#3EC7E0] transition-colors">{title}</h3>
        <p className="text-gray-400 mb-8 leading-relaxed relative z-10 flex-grow">{description}</p>

        <div className="mt-auto relative z-10">
          <span className="inline-flex items-center justify-center w-full py-3 px-6 rounded-xl border border-[#3EC7E0] text-[#3EC7E0] font-bold text-sm hover:bg-[#3EC7E0] hover:text-[#071421] transition-all duration-300">
            {language === 'en' ? 'Explore Product' : 'استكشف المنتج'}
            <ArrowRight className={`w-4 h-4 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
          </span>
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;
