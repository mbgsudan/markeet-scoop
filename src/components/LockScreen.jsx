
import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { Lock, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const LockScreen = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#1A1F25] border border-white/10 rounded-2xl p-8 md:p-12 max-w-md w-full text-center shadow-2xl"
      >
        <div className="w-20 h-20 bg-[#0A2540] rounded-full flex items-center justify-center mx-auto mb-6 border border-white/5">
          <Lock className="w-10 h-10 text-[#42FFB6]" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-3">{t.lockScreen.title}</h2>
        <p className="text-[#F8F9FA]/60 mb-8">{t.lockScreen.message}</p>
        
        <div className="space-y-4">
          <Link to="/login">
            <Button className="w-full bg-gradient-to-r from-[#0094FF] to-[#00D1FF] hover:opacity-90 text-white h-12 text-lg font-medium">
              {t.lockScreen.login}
            </Button>
          </Link>
          <Link to="/">
            <Button variant="ghost" className="w-full text-[#F8F9FA]/60 hover:text-white hover:bg-white/5">
              <ArrowLeft className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" />
              {t.lockScreen.back}
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default LockScreen;
