
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/supabaseClient';

const Contact = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { error } = await supabase
        .from('contacts')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            message: formData.message,
            created_at: new Date().toISOString()
          }
        ]);

      if (error) throw error;

      toast({
        title: language === 'en' ? 'Message Sent!' : 'تم إرسال الرسالة!',
        description: language === 'en'
          ? "We'll get back to you shortly."
          : "سوف نعود إليك قريبا."
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: language === 'en' ? 'Error' : 'خطأ',
        description: language === 'en'
          ? "Failed to send message. Please try again."
          : "فشل إرسال الرسالة. يرجى المحاولة مرة أخرى.",
        variant: "destructive"
      });
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: language === 'en' ? 'Email' : 'البريد الإلكتروني',
      value: 'info@markeetscope.com'
    },
    {
      icon: Phone,
      title: language === 'en' ? 'Phone' : 'الهاتف',
      value: '+249 123 456 789'
    },
    {
      icon: MapPin,
      title: language === 'en' ? 'Address' : 'العنوان',
      value: language === 'en' ? 'Khartoum, Sudan' : 'الخرطوم، السودان'
    }
  ];

  return (
    <>
      <Helmet>
        <title>{t.contact.title} - Markeet Scope</title>
        <meta name="description" content={t.contact.subtitle} />
      </Helmet>

      <div className="min-h-screen py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t.contact.title}</h1>
            <p className="text-xl text-[#F8F9FA]/70 max-w-3xl mx-auto">{t.contact.subtitle}</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: language === 'ar' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="bg-[#1A1F25] rounded-xl p-8 mb-8" style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <h2 className="text-2xl font-bold mb-6">
                  {language === 'en' ? 'Get in Touch' : 'تواصل معنا'}
                </h2>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0094FF] to-[#00D1FF] flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{info.title}</h3>
                        <p className="text-[#F8F9FA]/70">{info.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="aspect-video bg-gradient-to-br from-[#0094FF]/10 to-[#00D1FF]/10 rounded-xl flex items-center justify-center overflow-hidden">
                <img alt="Office location map" src="https://images.unsplash.com/photo-1518487346609-25352f3e0c8c" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: language === 'ar' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#1A1F25] rounded-xl p-8"
              style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
            >
              <h2 className="text-2xl font-bold mb-6">
                {language === 'en' ? 'Send us a Message' : 'أرسل لنا رسالة'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">{t.contact.name}</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#0A2540] rounded-lg px-4 py-3 text-[#F8F9FA] focus:outline-none focus:border-[#42FFB6]"
                    style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">{t.contact.email}</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#0A2540] rounded-lg px-4 py-3 text-[#F8F9FA] focus:outline-none focus:border-[#42FFB6]"
                    style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">{t.contact.message}</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    className="w-full bg-[#0A2540] rounded-lg px-4 py-3 text-[#F8F9FA] focus:outline-none focus:border-[#42FFB6] resize-none"
                    style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
                    required
                  />
                </div>

                <Button type="submit" className="w-full bg-gradient-to-r from-[#0094FF] to-[#00D1FF] hover:opacity-90 text-white">
                  <Send className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" />
                  {t.contact.send}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
