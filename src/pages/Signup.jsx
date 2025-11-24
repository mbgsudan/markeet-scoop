
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Loader2 } from 'lucide-react';

const Signup = () => {
  const { language } = useLanguage();
  const { signup } = useAuth();
  const t = translations[language];
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match");
        return;
    }
    setIsSubmitting(true);
    const success = await signup(formData.name, formData.email, formData.password);
    if (success) {
        navigate('/dashboard');
    }
    setIsSubmitting(false);
  };

  return (
    <>
      <Helmet>
        <title>{t.nav.signup} - Markeet Scope</title>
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
            <h1 className="text-2xl font-bold text-white mb-2">{t.signup.title}</h1>
            <p className="text-[#F8F9FA]/60">{t.signup.subtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[#F8F9FA] mb-2">{t.signup.name}</label>
              <div className="relative">
                <User className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#F8F9FA]/40" />
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-[#0A2540] border border-white/10 rounded-lg py-3 px-10 text-white focus:outline-none focus:border-[#42FFB6]" 
                  placeholder="John Doe" 
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#F8F9FA] mb-2">{t.signup.email}</label>
              <div className="relative">
                <Mail className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#F8F9FA]/40" />
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-[#0A2540] border border-white/10 rounded-lg py-3 px-10 text-white focus:outline-none focus:border-[#42FFB6]" 
                  placeholder="name@company.com" 
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#F8F9FA] mb-2">{t.signup.password}</label>
              <div className="relative">
                <Lock className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#F8F9FA]/40" />
                <input 
                  type="password" 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full bg-[#0A2540] border border-white/10 rounded-lg py-3 px-10 text-white focus:outline-none focus:border-[#42FFB6]" 
                  placeholder="••••••••" 
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#F8F9FA] mb-2">{t.signup.confirmPassword}</label>
              <div className="relative">
                <Lock className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#F8F9FA]/40" />
                <input 
                  type="password" 
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  className="w-full bg-[#0A2540] border border-white/10 rounded-lg py-3 px-10 text-white focus:outline-none focus:border-[#42FFB6]" 
                  placeholder="••••••••" 
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-[#0094FF] to-[#00D1FF] hover:opacity-90 text-white py-6 text-lg">
               {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : t.signup.submit}
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-[#F8F9FA]/60">
            {t.signup.hasAccount} <Link to="/login" className="text-[#42FFB6] font-semibold hover:underline">{t.signup.login}</Link>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Signup;
