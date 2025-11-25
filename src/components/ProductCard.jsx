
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
        className="bg-card rounded-2xl p-8 h-full border border-border hover:border-primary shadow-lg hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 flex flex-col group relative overflow-hidden"
      >
        {/* Hover Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        <div className="w-14 h-14 rounded-xl bg-background flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-border group-hover:border-primary relative z-10">
          <Icon className="w-7 h-7 text-primary" />
        </div>

        <h3 className="text-2xl font-bold text-foreground mb-3 relative z-10 group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-muted-foreground mb-8 leading-relaxed relative z-10 flex-grow">{description}</p>

        <div className="mt-auto relative z-10">
          <span className="inline-flex items-center justify-center w-full py-3 px-6 rounded-xl border border-primary text-primary font-bold text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300">
            {language === 'en' ? 'Explore Product' : 'استكشف المنتج'}
            <ArrowRight className={`w-4 h-4 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
          </span>
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;
