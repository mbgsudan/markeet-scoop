
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: language === 'en' ? 'What is Markeet Scope?' : 'ما هو ماركيت سكوب؟',
      answer: language === 'en' 
        ? 'Markeet Scope is Sudan\'s leading market intelligence platform, providing comprehensive data, analytics, and insights about the Sudanese digital landscape and market trends.'
        : 'ماركيت سكوب هي منصة ذكاء السوق الرائدة في السودان، توفر بيانات وتحليلات ورؤى شاملة حول المشهد الرقمي السوداني واتجاهات السوق.'
    },
    {
      question: language === 'en' ? 'How accurate is your data?' : 'ما مدى دقة بياناتك؟',
      answer: language === 'en' 
        ? 'We employ rigorous data collection and verification processes, combining automated tools with human verification to ensure the highest level of accuracy. Our data is updated in real-time and cross-referenced from multiple sources.'
        : 'نستخدم عمليات صارمة لجمع البيانات والتحقق منها، ونجمع بين الأدوات الآلية والتحقق البشري لضمان أعلى مستوى من الدقة. يتم تحديث بياناتنا في الوقت الفعلي والإشارة المرجعية من مصادر متعددة.'
    },
    {
      question: language === 'en' ? 'Can I cancel my subscription anytime?' : 'هل يمكنني إلغاء اشتراكي في أي وقت؟',
      answer: language === 'en' 
        ? 'Yes, you can cancel your subscription at any time. There are no long-term contracts or cancellation fees. Your access will continue until the end of your current billing period.'
        : 'نعم، يمكنك إلغاء اشتراكك في أي وقت. لا توجد عقود طويلة الأجل أو رسوم إلغاء. سيستمر وصولك حتى نهاية فترة الفوترة الحالية.'
    },
    {
      question: language === 'en' ? 'Do you offer a free trial?' : 'هل تقدمون تجربة مجانية؟',
      answer: language === 'en' 
        ? 'Yes, we offer a 14-day free trial for all new users. No credit card required. You\'ll have full access to all features during the trial period.'
        : 'نعم، نقدم تجربة مجانية لمدة 14 يومًا لجميع المستخدمين الجدد. لا حاجة لبطاقة ائتمان. سيكون لديك وصول كامل إلى جميع الميزات خلال فترة التجربة.'
    },
    {
      question: language === 'en' ? 'What payment methods do you accept?' : 'ما هي طرق الدفع التي تقبلونها؟',
      answer: language === 'en' 
        ? 'We accept all major credit cards (Visa, Mastercard, American Express), bank transfers, and mobile money payments. For enterprise plans, we also offer invoice-based billing.'
        : 'نقبل جميع بطاقات الائتمان الرئيسية (فيزا، ماستركارد، أمريكان إكسبريس)، والتحويلات المصرفية، ومدفوعات الأموال عبر الهاتف المحمول. بالنسبة لخطط المؤسسات، نقدم أيضًا الفوترة القائمة على الفواتير.'
    },
    {
      question: language === 'en' ? 'How often is the data updated?' : 'كم مرة يتم تحديث البيانات؟',
      answer: language === 'en' 
        ? 'Our data is updated in real-time for most metrics. Social media data is refreshed every 15 minutes, while market reports are updated weekly or monthly depending on the sector.'
        : 'يتم تحديث بياناتنا في الوقت الفعلي لمعظم المقاييس. يتم تحديث بيانات وسائل التواصل الاجتماعي كل 15 دقيقة، بينما يتم تحديث تقارير السوق أسبوعيًا أو شهريًا حسب القطاع.'
    },
    {
      question: language === 'en' ? 'Can I export the data?' : 'هل يمكنني تصدير البيانات؟',
      answer: language === 'en' 
        ? 'Yes, all plans include data export functionality. You can export data in various formats including CSV, Excel, PDF, and JSON. API access is available for Professional plans and above.'
        : 'نعم، تتضمن جميع الخطط وظيفة تصدير البيانات. يمكنك تصدير البيانات بتنسيقات مختلفة بما في ذلك CSV و Excel و PDF و JSON. الوصول إلى API متاح للخطط المحترفة وما فوق.'
    },
    {
      question: language === 'en' ? 'Do you provide training?' : 'هل تقدمون التدريب؟',
      answer: language === 'en' 
        ? 'Yes, we provide comprehensive onboarding and training for all new users. Professional and Enterprise plans include personalized training sessions and ongoing support.'
        : 'نعم، نقدم تدريبًا شاملاً لجميع المستخدمين الجدد. تتضمن الخطط المحترفة والمؤسسية جلسات تدريب شخصية ودعمًا مستمرًا.'
    },
    {
      question: language === 'en' ? 'Is my data secure?' : 'هل بياناتي آمنة؟',
      answer: language === 'en' 
        ? 'Absolutely. We use industry-standard encryption (SSL/TLS) for all data transmission and storage. Our infrastructure is hosted on secure servers with regular security audits and compliance with international data protection standards.'
        : 'بالتأكيد. نستخدم التشفير القياسي في الصناعة (SSL/TLS) لجميع عمليات نقل البيانات وتخزينها. يتم استضافة بنيتنا التحتية على خوادم آمنة مع عمليات تدقيق أمنية منتظمة والامتثال لمعايير حماية البيانات الدولية.'
    },
    {
      question: language === 'en' ? 'Can I upgrade or downgrade my plan?' : 'هل يمكنني ترقية أو تخفيض خطتي؟',
      answer: language === 'en' 
        ? 'Yes, you can change your plan at any time. Upgrades take effect immediately, while downgrades will take effect at the start of your next billing cycle.'
        : 'نعم، يمكنك تغيير خطتك في أي وقت. تسري الترقيات على الفور، بينما ستسري التخفيضات في بداية دورة الفوترة التالية.'
    },
    {
      question: language === 'en' ? 'Do you offer custom solutions?' : 'هل تقدمون حلولاً مخصصة؟',
      answer: language === 'en' 
        ? 'Yes, our Enterprise plan includes custom solutions tailored to your specific needs. This can include custom data collection, specialized reports, and integration with your existing systems.'
        : 'نعم، تتضمن خطة المؤسسات لدينا حلولاً مخصصة مصممة خصيصًا لاحتياجاتك المحددة. يمكن أن يشمل ذلك جمع البيانات المخصصة والتقارير المتخصصة والتكامل مع أنظمتك الحالية.'
    },
    {
      question: language === 'en' ? 'What industries do you cover?' : 'ما هي الصناعات التي تغطونها؟',
      answer: language === 'en' 
        ? 'We cover all major industries in Sudan including telecommunications, banking, retail, food & beverage, technology, healthcare, education, and more. Our database includes over 500 brands across 20+ sectors.'
        : 'نغطي جميع الصناعات الرئيسية في السودان بما في ذلك الاتصالات والبنوك والتجزئة والأغذية والمشروبات والتكنولوجيا والرعاية الصحية والتعليم والمزيد. تتضمن قاعدة بياناتنا أكثر من 500 علامة تجارية عبر أكثر من 20 قطاعًا.'
    },
    {
      question: language === 'en' ? 'How do I contact support?' : 'كيف أتواصل مع الدعم؟',
      answer: language === 'en' 
        ? 'You can reach our support team via email at support@markeetscope.com, through the in-app chat, or by phone at +249 123 456 789. Our support hours are Sunday-Thursday, 9 AM - 6 PM Sudan time.'
        : 'يمكنك الوصول إلى فريق الدعم لدينا عبر البريد الإلكتروني على support@markeetscope.com، من خلال الدردشة داخل التطبيق، أو عبر الهاتف على +249 123 456 789. ساعات الدعم لدينا من الأحد إلى الخميس، من 9 صباحًا إلى 6 مساءً بتوقيت السودان.'
    },
    {
      question: language === 'en' ? 'Do you have a mobile app?' : 'هل لديكم تطبيق للهاتف المحمول؟',
      answer: language === 'en' 
        ? 'Currently, our platform is web-based and fully responsive, working seamlessly on all devices. A dedicated mobile app for iOS and Android is in development and will be released soon.'
        : 'حاليًا، منصتنا قائمة على الويب ومتجاوبة بالكامل، وتعمل بسلاسة على جميع الأجهزة. تطبيق مخصص للهاتف المحمول لنظامي iOS و Android قيد التطوير وسيتم إصداره قريبًا.'
    },
    {
      question: language === 'en' ? 'Can I share my account with team members?' : 'هل يمكنني مشاركة حسابي مع أعضاء الفريق؟',
      answer: language === 'en' 
        ? 'Yes, all plans except Starter include multiple user accounts. You can add team members and assign different permission levels based on their roles.'
        : 'نعم، تتضمن جميع الخطط باستثناء المبتدئ حسابات مستخدمين متعددة. يمكنك إضافة أعضاء الفريق وتعيين مستويات أذونات مختلفة بناءً على أدوارهم.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>{t.faq.title} - Markeet Scope</title>
        <meta name="description" content={t.faq.subtitle} />
      </Helmet>

      <div className="min-h-screen py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t.faq.title}</h1>
            <p className="text-xl text-[#F8F9FA]/70 max-w-3xl mx-auto">{t.faq.subtitle}</p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * index }}
                className="bg-[#1A1F25] rounded-xl overflow-hidden"
                style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <span className="font-semibold text-lg pr-4 rtl:pr-0 rtl:pl-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#42FFB6] flex-shrink-0 transition-transform ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-2">
                      <p className="text-[#F8F9FA]/70 leading-relaxed">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQ;
