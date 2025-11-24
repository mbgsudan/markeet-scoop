
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';

const ForgotPassword = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Helmet>
        <title>{t.forgotPassword.title} - Markeet Scope</title>
      </Helmet>
      <div className="min-h-screen flex items-center justify-center py-20 px-4 bg-[#0A2540]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-[#1A1F25] rounded-xl p-8 shadow-2xl"
          style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
        >
          <div className="text-center mb-8">
            <img src="https://horizons-cdn.hostinger.com/063d55ae-4971-4283-9e3e-8986e7454d80/f19f8876ce5784f063a286c1d6150a53.png" alt="Logo" className="h-10 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-2">{t.forgotPassword.title}</h1>
            <p className="text-[#F8F9FA]/60">{t.forgotPassword.subtitle}</p>
          </div>

          {submitted ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8">
              <div className="w-16 h-16 bg-[#42FFB6]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-[#42FFB6]" />
              </div>
              <p className="text-[#42FFB6] font-medium mb-6">{t.forgotPassword.success}</p>
              <Link to="/login">
                <Button variant="outline" className="border-white/10 text-white hover:bg-white/5">
                  {t.forgotPassword.backToLogin}
                </Button>
              </Link>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#F8F9FA] mb-2">{t.forgotPassword.email}</label>
                <div className="relative">
                  <Mail className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#F8F9FA]/40" />
                  <input 
                    type="email" 
                    className="w-full bg-[#0A2540] border border-white/10 rounded-lg py-3 px-10 text-white focus:outline-none focus:border-[#42FFB6]" 
                    placeholder="name@company.com" 
                    required
                  />
                </div>
              </div>

              <Button type="submit" className="w-full bg-gradient-to-r from-[#0094FF] to-[#00D1FF] hover:opacity-90 text-white py-6 text-lg">
                {t.forgotPassword.submit}
              </Button>

              <div className="text-center">
                <Link to="/login" className="inline-flex items-center text-sm text-[#F8F9FA]/60 hover:text-white transition-colors">
                  <ArrowLeft className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" />
                  {t.forgotPassword.backToLogin}
                </Link>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </>
  );
};

export default ForgotPassword;
