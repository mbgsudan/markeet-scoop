
import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import FeatureCard from './FeatureCard';

const ProductTemplate = ({ 
  title, 
  description, 
  features, 
  useCases, 
  imageKeyword 
}) => {
  const { language } = useLanguage();

  const t = language === 'en' ? {
    tryNow: "Try Now",
    requestDemo: "Request Enterprise Demo",
    featuresTitle: "Key Features",
    useCasesTitle: "Real-World Use Cases",
    ready: "Ready to get started?"
  } : {
    tryNow: "جرّب الآن",
    requestDemo: "طلب نسخة للشركات",
    featuresTitle: "المميزات الرئيسية",
    useCasesTitle: "حالات استخدام واقعية",
    ready: "جاهز للبدء؟"
  };

  return (
    <>
      <Helmet>
        <title>{title} - Markeet Scope</title>
        <meta name="description" content={description} />
      </Helmet>

      <div className="min-h-screen bg-[#071421] text-white font-arabic overflow-hidden">
        
        {/* Hero Section */}
        <section className="pt-32 pb-20 relative">
           {/* Background Elements */}
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#3EC7E0]/10 blur-[100px] rounded-full -z-10"></div>
           <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#2EA3F2]/10 blur-[80px] rounded-full -z-10"></div>

           <div className="container mx-auto px-4 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                 <motion.div 
                   initial={{ opacity: 0, x: language === 'ar' ? 30 : -30 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ duration: 0.6 }}
                 >
                    <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                      {title}
                    </h1>
                    <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-lg">
                      {description}
                    </p>
                    <div className="flex flex-wrap gap-4">
                       <Link to="/signup">
                          <button className="bg-gradient-to-r from-[#3EC7E0] to-[#2EA3F2] text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-[#3EC7E0]/30 hover:brightness-110 hover:scale-105 transition-all duration-300 flex items-center">
                             {t.tryNow}
                             <ArrowRight className={`w-5 h-5 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                          </button>
                       </Link>
                       <Link to="/contact">
                          <button className="bg-transparent border border-[#2EA3F2] text-[#2EA3F2] px-8 py-4 rounded-xl font-bold hover:bg-[#2EA3F2]/10 transition-colors">
                             {t.requestDemo}
                          </button>
                       </Link>
                    </div>
                 </motion.div>

                 <motion.div 
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   transition={{ duration: 0.8 }}
                   className="relative"
                 >
                    <div className="rounded-3xl overflow-hidden border border-[#1E3A5F] shadow-2xl shadow-[#3EC7E0]/10 relative aspect-video group">
                       <div className="absolute inset-0 bg-gradient-to-t from-[#071421] via-transparent to-transparent opacity-60 z-10"></div>
                       <img alt={`${title} Dashboard`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://images.unsplash.com/photo-1681583721761-5b42c7881164" />
                    </div>
                 </motion.div>
              </div>
           </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 bg-[#0F2439]/30">
           <div className="container mx-auto px-4 lg:px-8">
              <div className="text-center mb-16">
                 <h2 className="text-3xl font-bold mb-4 text-white">{t.featuresTitle}</h2>
                 <div className="w-20 h-1 bg-gradient-to-r from-[#3EC7E0] to-[#2EA3F2] mx-auto rounded-full"></div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {features.map((feature, idx) => (
                    <FeatureCard key={idx} {...feature} delay={idx * 0.1} />
                 ))}
              </div>
           </div>
        </section>

        {/* Use Cases */}
        <section className="py-20 bg-[#071421]">
           <div className="container mx-auto px-4 lg:px-8">
              <h2 className="text-3xl font-bold mb-12 text-center text-white">{t.useCasesTitle}</h2>
              <div className="grid md:grid-cols-3 gap-8">
                 {useCases.map((useCase, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-[#0F2439] rounded-2xl p-8 border border-[#1E3A5F]"
                    >
                       <div className="w-12 h-12 bg-[#3EC7E0]/10 rounded-full flex items-center justify-center mb-6">
                          <CheckCircle2 className="w-6 h-6 text-[#3EC7E0]" />
                       </div>
                       <h3 className="text-xl font-bold text-white mb-4">{useCase.title}</h3>
                       <p className="text-gray-400 text-sm leading-relaxed">{useCase.desc}</p>
                    </motion.div>
                 ))}
              </div>
           </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-r from-[#3EC7E0]/20 to-[#2EA3F2]/20"></div>
           <div className="container mx-auto px-4 text-center relative z-10">
              <h2 className="text-3xl font-bold text-white mb-8">{t.ready}</h2>
              <Link to="/signup">
                 <button className="bg-white text-[#071421] px-10 py-5 rounded-xl font-bold text-lg shadow-xl hover:scale-105 transition-transform">
                    {t.tryNow}
                 </button>
              </Link>
           </div>
        </section>

      </div>
    </>
  );
};

export default ProductTemplate;
