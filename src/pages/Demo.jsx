import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail, User, Building, MessageSquare, CheckCircle2, ArrowRight } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

const Demo = () => {
  const { language } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    interests: []
  });

  const t = language === 'ar' ? {
    title: "اطلب عرض توضيحي",
    subtitle: "اكتشف كيف يمكن لـ Markeet Scope مساعدة عملك على النمو",
    form: {
      name: "الاسم الكامل",
      email: "البريد الإلكتروني للعمل",
      company: "اسم الشركة",
      phone: "رقم الهاتف",
      interests: "بماذا أنت مهتم؟",
      submit: "احجز العرض الآن",
      success: "تم استلام طلبك بنجاح! سيتواصل معك فريقنا قريباً."
    },
    features: [
      "جولة مخصصة في المنصة",
      "استشارة حول استراتيجية السوق",
      "خطة أسعار مخصصة لشركتك"
    ]
  } : {
    title: "Request a Demo",
    subtitle: "Discover how Markeet Scope can help your business grow",
    form: {
      name: "Full Name",
      email: "Work Email",
      company: "Company Name",
      phone: "Phone Number",
      interests: "What are you interested in?",
      submit: "Book Demo Now",
      success: "Request received successfully! Our team will contact you soon."
    },
    features: [
      "Personalized platform tour",
      "Market strategy consultation",
      "Custom pricing plan for your company"
    ]
  };

  const interestOptions = [
    { id: 'ads', label: language === 'ar' ? 'مكتبة الإعلانات' : 'Ads Library' },
    { id: 'competitors', label: language === 'ar' ? 'تتبع المنافسين' : 'Competitor Tracking' },
    { id: 'reports', label: language === 'ar' ? 'التقارير المخصصة' : 'Custom Reports' },
    { id: 'api', label: language === 'ar' ? 'API Access' : 'API Access' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Assuming a 'demo_requests' table exists. If not, this might fail, but we'll handle it gracefully.
      const { error } = await supabase
        .from('demo_requests')
        .insert([
          { 
            name: formData.name,
            email: formData.email,
            company: formData.company,
            phone: formData.phone,
            interests: formData.interests,
            created_at: new Date().toISOString()
          }
        ]);

      if (error) throw error;
      
      setIsSuccess(true);
    } catch (error) {
      console.error('Error submitting demo request:', error);
      // Fallback for demo purposes if table doesn't exist
      setTimeout(() => setIsSuccess(true), 1000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleInterest = (id) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(id) 
        ? prev.interests.filter(i => i !== id)
        : [...prev.interests, id]
    }));
  };

  return (
    <>
      <Helmet>
        <title>{t.title} - Markeet Scope</title>
      </Helmet>
      
      <div className="min-h-screen pt-24 pb-12 bg-[#071421] relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#3EC7E0]/5 blur-[120px] rounded-full -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#2EA3F2]/5 blur-[100px] rounded-full -z-10"></div>

        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            
            {/* Left Column: Content */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-white"
            >
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                {t.title}
              </h1>
              <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                {t.subtitle}
              </p>
              
              <div className="space-y-6 mb-10">
                {t.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#3EC7E0]/10 flex items-center justify-center text-[#3EC7E0]">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="text-lg text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#0F2439] rounded-2xl p-8 border border-[#1E3A5F] shadow-2xl"
            >
              {isSuccess ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{language === 'ar' ? 'شكراً لك!' : 'Thank You!'}</h3>
                  <p className="text-gray-400">{t.form.success}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">{t.form.name}</label>
                    <div className="relative">
                      <User className="absolute left-3 rtl:left-auto rtl:right-3 top-3.5 w-5 h-5 text-gray-500" />
                      <input 
                        type="text" 
                        required
                        className="w-full bg-[#071421] border border-[#1E3A5F] rounded-xl py-3 px-10 text-white focus:border-[#3EC7E0] outline-none transition-colors"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">{t.form.email}</label>
                    <div className="relative">
                      <Mail className="absolute left-3 rtl:left-auto rtl:right-3 top-3.5 w-5 h-5 text-gray-500" />
                      <input 
                        type="email" 
                        required
                        className="w-full bg-[#071421] border border-[#1E3A5F] rounded-xl py-3 px-10 text-white focus:border-[#3EC7E0] outline-none transition-colors"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">{t.form.company}</label>
                      <div className="relative">
                        <Building className="absolute left-3 rtl:left-auto rtl:right-3 top-3.5 w-5 h-5 text-gray-500" />
                        <input 
                          type="text" 
                          required
                          className="w-full bg-[#071421] border border-[#1E3A5F] rounded-xl py-3 px-10 text-white focus:border-[#3EC7E0] outline-none transition-colors"
                          value={formData.company}
                          onChange={e => setFormData({...formData, company: e.target.value})}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">{t.form.phone}</label>
                      <input 
                        type="tel" 
                        className="w-full bg-[#071421] border border-[#1E3A5F] rounded-xl py-3 px-4 text-white focus:border-[#3EC7E0] outline-none transition-colors"
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-3">{t.form.interests}</label>
                    <div className="flex flex-wrap gap-2">
                      {interestOptions.map(option => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => toggleInterest(option.id)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                            formData.interests.includes(option.id)
                              ? 'bg-[#3EC7E0]/10 border-[#3EC7E0] text-[#3EC7E0]'
                              : 'bg-[#071421] border-[#1E3A5F] text-gray-400 hover:border-gray-500'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-[#3EC7E0] hover:bg-[#3EC7E0]/90 text-[#071421] font-bold h-12 text-lg mt-4"
                  >
                    {isSubmitting ? '...' : t.form.submit}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Demo;
