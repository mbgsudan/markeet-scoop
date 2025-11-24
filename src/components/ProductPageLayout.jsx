
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const ProductPageLayout = ({ title, description, features, imageKeyword, ctaPrimary, ctaSecondary }) => {
  const { language } = useLanguage();
  
  return (
    <>
      <Helmet>
        <title>{title} - Markeet Scope</title>
        <meta name="description" content={description} />
      </Helmet>

      <div className="min-h-screen bg-[#F9F9F9]">
        {/* Hero */}
        <section className="pt-12 pb-20 lg:pt-20 lg:pb-32 container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-4xl lg:text-6xl font-bold text-[#0D1C2E] mb-6 leading-tight">{title}</h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">{description}</p>
              
              <ul className="space-y-4 mb-10">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-lg text-[#0D1C2E]">
                    <CheckCircle2 className="w-6 h-6 text-[#16E0F6]" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-4">
                <Link to="/signup">
                  <Button className="h-14 px-8 bg-[#0D1C2E] text-[#16E0F6] hover:bg-[#0D1C2E]/90 text-lg font-bold rounded-xl shadow-lg shadow-[#0D1C2E]/20">
                    {ctaPrimary} <ArrowRight className={`w-5 h-5 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                  </Button>
                </Link>
                {ctaSecondary && (
                  <Link to="/contact">
                    <Button variant="outline" className="h-14 px-8 border-[#0D1C2E] text-[#0D1C2E] hover:bg-[#0D1C2E]/5 text-lg font-bold rounded-xl">
                      {ctaSecondary}
                    </Button>
                  </Link>
                )}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl shadow-[#16E0F6]/20 border border-gray-200 bg-white relative group">
                <img alt={title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1C2E]/40 to-transparent"></div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ProductPageLayout;
