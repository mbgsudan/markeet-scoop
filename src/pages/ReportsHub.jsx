
import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Download, FileText, Calendar, Eye } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const ReportsHub = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const { toast } = useToast();

  const reports = [
    {
      title: language === 'en' ? 'Sudan Telecom Market Report Q4 2025' : 'تقرير سوق الاتصالات السوداني Q4 2025',
      category: language === 'en' ? 'Telecommunications' : 'الاتصالات',
      date: '2025-11-15',
      pages: 45,
      downloads: '2.3K',
      color: 'from-[#0094FF] to-[#00D1FF]'
    },
    {
      title: language === 'en' ? 'Banking Sector Digital Transformation 2025' : 'التحول الرقمي للقطاع المصرفي 2025',
      category: language === 'en' ? 'Banking' : 'البنوك',
      date: '2025-11-10',
      pages: 62,
      downloads: '1.8K',
      color: 'from-[#42FFB6] to-[#00D1FF]'
    },
    {
      title: language === 'en' ? 'E-commerce Growth Analysis 2025' : 'تحليل نمو التجارة الإلكترونية 2025',
      category: language === 'en' ? 'Retail' : 'التجزئة',
      date: '2025-11-05',
      pages: 38,
      downloads: '3.1K',
      color: 'from-[#FFA502] to-[#FF6348]'
    },
    {
      title: language === 'en' ? 'Social Media Trends Report 2025' : 'تقرير اتجاهات وسائل التواصل الاجتماعي 2025',
      category: language === 'en' ? 'Digital Marketing' : 'التسويق الرقمي',
      date: '2025-10-28',
      pages: 51,
      downloads: '4.2K',
      color: 'from-[#FF6B9D] to-[#C44569]'
    },
    {
      title: language === 'en' ? 'Consumer Behavior Insights 2025' : 'رؤى سلوك المستهلك 2025',
      category: language === 'en' ? 'Market Research' : 'أبحاث السوق',
      date: '2025-10-20',
      pages: 73,
      downloads: '2.7K',
      color: 'from-[#A55EEA] to-[#8854D0]'
    },
    {
      title: language === 'en' ? 'Digital Advertising Landscape 2025' : 'مشهد الإعلان الرقمي 2025',
      category: language === 'en' ? 'Advertising' : 'الإعلان',
      date: '2025-10-15',
      pages: 56,
      downloads: '3.5K',
      color: 'from-[#0094FF] to-[#42FFB6]'
    }
  ];

  const categories = [
    language === 'en' ? 'All Reports' : 'جميع التقارير',
    language === 'en' ? 'Telecommunications' : 'الاتصالات',
    language === 'en' ? 'Banking' : 'البنوك',
    language === 'en' ? 'Retail' : 'التجزئة',
    language === 'en' ? 'Digital Marketing' : 'التسويق الرقمي',
    language === 'en' ? 'Market Research' : 'أبحاث السوق'
  ];

  const handleDownload = () => {
    toast({
      title: language === 'en' ? '🚧 Feature Coming Soon' : '🚧 الميزة قريباً',
      description: language === 'en' 
        ? "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
        : "هذه الميزة غير متاحة حالياً - لكن لا تقلق! يمكنك طلبها في رسالتك التالية! 🚀"
    });
  };

  return (
    <>
      <Helmet>
        <title>{t.reportsHub.title} - Markeet Scope</title>
        <meta name="description" content={t.reportsHub.subtitle} />
      </Helmet>

      <div className="min-h-screen pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 md:mb-12"
        >
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-4 text-white">{t.reportsHub.title}</h1>
          <p className="text-base md:text-xl text-[#F8F9FA]/70 max-w-3xl mx-auto px-4">{t.reportsHub.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-2 md:gap-3 justify-center mb-8 md:mb-12 px-4"
        >
          {categories.map((category, index) => (
            <button key={index} className={`px-4 md:px-6 py-2 rounded-full border transition-all text-sm md:text-base ${index === 0 ? 'bg-gradient-to-r from-[#0094FF] to-[#00D1FF] border-transparent text-white' : 'border-white/10 hover:border-[#42FFB6]/50 hover:bg-white/5 text-[#F8F9FA]'}`}>
              {category}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 px-4 md:px-0">
          {reports.map((report, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              className="bg-[#1A1F25] rounded-xl overflow-hidden transition-all duration-300 shadow-lg shadow-transparent hover:shadow-[#0094FF]/10 flex flex-col"
              style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
            >
              <div className={`h-1.5 md:h-2 bg-gradient-to-r ${report.color}`}></div>
              <div className="p-5 md:p-6 flex-1 flex flex-col">
                <div className={`w-12 h-12 md:w-14 md:h-14 rounded-lg bg-gradient-to-br ${report.color} flex items-center justify-center mb-4`}>
                  <FileText className="w-6 h-6 md:w-7 md:h-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-3 line-clamp-2 text-white">{report.title}</h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-[#42FFB6]">{report.category}</span>
                </div>
                <div className="space-y-2 mb-6 text-sm text-[#F8F9FA]/70 mt-auto">
                  <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>{report.date}</span></div>
                  <div className="flex items-center gap-2"><FileText className="w-4 h-4" /><span>{report.pages} {t.reportsHub.pages}</span></div>
                  <div className="flex items-center gap-2"><Eye className="w-4 h-4" /><span>{report.downloads} {t.reportsHub.download}s</span></div>
                </div>
                <Button onClick={handleDownload} className="w-full bg-gradient-to-r from-[#0094FF] to-[#00D1FF] hover:opacity-90 text-white h-12 md:h-10">
                  <Download className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" />
                  {t.reportsHub.download}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ReportsHub;
