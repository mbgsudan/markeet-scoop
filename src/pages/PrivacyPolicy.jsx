
import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const sections = [
    {
      title: language === 'en' ? 'Information We Collect' : 'المعلومات التي نجمعها',
      content: language === 'en' 
        ? 'We collect information you provide directly to us, such as when you create an account, subscribe to our services, or contact us for support. This may include your name, email address, company information, and payment details.'
        : 'نجمع المعلومات التي تقدمها لنا مباشرة، مثل عندما تنشئ حسابًا أو تشترك في خدماتنا أو تتصل بنا للحصول على الدعم. قد يشمل ذلك اسمك وعنوان بريدك الإلكتروني ومعلومات الشركة وتفاصيل الدفع.'
    },
    {
      title: language === 'en' ? 'How We Use Your Information' : 'كيف نستخدم معلوماتك',
      content: language === 'en' 
        ? 'We use the information we collect to provide, maintain, and improve our services, process transactions, send you technical notices and support messages, and communicate with you about products, services, and events.'
        : 'نستخدم المعلومات التي نجمعها لتوفير خدماتنا وصيانتها وتحسينها، ومعالجة المعاملات، وإرسال إشعارات فنية ورسائل دعم لك، والتواصل معك حول المنتجات والخدمات والأحداث.'
    },
    {
      title: language === 'en' ? 'Data Security' : 'أمن البيانات',
      content: language === 'en' 
        ? 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. We use industry-standard encryption for data transmission and storage.'
        : 'نطبق تدابير تقنية وتنظيمية مناسبة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو التعديل أو الكشف أو التدمير. نستخدم التشفير القياسي في الصناعة لنقل البيانات وتخزينها.'
    },
    {
      title: language === 'en' ? 'Data Sharing' : 'مشاركة البيانات',
      content: language === 'en' 
        ? 'We do not sell your personal information. We may share your information with third-party service providers who perform services on our behalf, such as payment processing and data analysis, under strict confidentiality agreements.'
        : 'نحن لا نبيع معلوماتك الشخصية. قد نشارك معلوماتك مع مزودي خدمات الطرف الثالث الذين يقدمون خدمات نيابة عنا، مثل معالجة الدفع وتحليل البيانات، بموجب اتفاقيات سرية صارمة.'
    },
    {
      title: language === 'en' ? 'Your Rights' : 'حقوقك',
      content: language === 'en' 
        ? 'You have the right to access, update, or delete your personal information at any time. You can also opt out of marketing communications and request a copy of your data. Contact us at privacy@markeetscope.com to exercise these rights.'
        : 'لديك الحق في الوصول إلى معلوماتك الشخصية أو تحديثها أو حذفها في أي وقت. يمكنك أيضًا إلغاء الاشتراك في الاتصالات التسويقية وطلب نسخة من بياناتك. اتصل بنا على privacy@markeetscope.com لممارسة هذه الحقوق.'
    },
    {
      title: language === 'en' ? 'Cookies and Tracking' : 'ملفات تعريف الارتباط والتتبع',
      content: language === 'en' 
        ? 'We use cookies and similar tracking technologies to collect information about your browsing activities and to personalize your experience. You can control cookies through your browser settings.'
        : 'نستخدم ملفات تعريف الارتباط وتقنيات التتبع المماثلة لجمع معلومات حول أنشطة التصفح الخاصة بك ولتخصيص تجربتك. يمكنك التحكم في ملفات تعريف الارتباط من خلال إعدادات المتصفح الخاص بك.'
    },
    {
      title: language === 'en' ? 'Changes to This Policy' : 'التغييرات على هذه السياسة',
      content: language === 'en' 
        ? 'We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last Updated" date.'
        : 'قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر. سنخطرك بأي تغييرات عن طريق نشر السياسة الجديدة على هذه الصفحة وتحديث تاريخ "آخر تحديث".'
    }
  ];

  return (
    <>
      <Helmet>
        <title>{t.privacy.title} - Markeet Scope</title>
        <meta name="description" content={t.privacy.subtitle} />
      </Helmet>

      <div className="min-h-screen py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t.privacy.title}</h1>
            <p className="text-xl text-[#F8F9FA]/70 max-w-3xl mx-auto mb-4">{t.privacy.subtitle}</p>
            <p className="text-sm text-[#F8F9FA]/60">
              {t.privacy.lastUpdated}: {language === 'en' ? 'November 20, 2025' : '20 نوفمبر 2025'}
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#1A1F25] rounded-xl p-8 lg:p-12 mb-8"
              style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
            >
              <p className="text-[#F8F9FA]/80 leading-relaxed mb-6">
                {language === 'en' 
                  ? 'At Markeet Scope, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform and services.'
                  : 'في ماركيت سكوب، نأخذ خصوصيتك على محمل الجد. توضح سياسة الخصوصية هذه كيفية جمع معلوماتك واستخدامها والكشف عنها وحمايتها عند استخدام منصتنا وخدماتنا.'}
              </p>
            </motion.div>

            <div className="space-y-6">
              {sections.map((section, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="bg-[#1A1F25] rounded-xl p-8"
                  style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
                >
                  <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                  <p className="text-[#F8F9FA]/80 leading-relaxed">{section.content}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-r from-[#0094FF] to-[#00D1FF] rounded-xl p-8 mt-12 text-center"
            >
              <h2 className="text-2xl font-bold mb-4 text-white">
                {language === 'en' ? 'Questions About Privacy?' : 'أسئلة حول الخصوصية؟'}
              </h2>
              <p className="text-white/90 mb-6">
                {language === 'en' 
                  ? 'If you have any questions about this Privacy Policy, please contact us at privacy@markeetscope.com'
                  : 'إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى الاتصال بنا على privacy@markeetscope.com'}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;
