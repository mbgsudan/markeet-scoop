
import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import PricingCard from '@/components/PricingCard';
import { CheckCircle2, X } from 'lucide-react';

const Pricing = () => {
  const { language } = useLanguage();

  const plans = language === 'en' ? [
    {
      name: "Basic",
      price: "$49",
      desc: "For individuals starting out.",
      features: ["Ads Library Access", "Content Hub Ideas", "1 Competitor"],
      cta: "Start Basic",
      isPopular: false
    },
    {
      name: "Business",
      price: "$149",
      desc: "For growing brands and teams.",
      features: ["Everything in Basic", "Price Monitor", "5 Competitors", "Standard Reports"],
      cta: "Start Business",
      isPopular: true
    },
    {
      name: "Agencies",
      price: "$299",
      desc: "For agencies managing multiple clients.",
      features: ["Everything in Business", "Brand Health", "Unlimited Competitors", "White Label Reports"],
      cta: "Start Agency",
      isPopular: false
    },
    {
      name: "Enterprise",
      price: "Custom",
      desc: "Tailored solutions for large organizations.",
      features: ["API Access", "Custom Integrations", "Dedicated Manager", "SLA"],
      cta: "Contact Sales",
      isPopular: false
    }
  ] : [
    {
      name: "الأساسية",
      price: "$49",
      desc: "للأفراد في بداية الطريق.",
      features: ["مكتبة الإعلانات", "أفكار محتوى", "منافس واحد"],
      cta: "ابدأ الأساسية",
      isPopular: false
    },
    {
      name: "الأعمال",
      price: "$149",
      desc: "للعلامات التجارية والفرق النامية.",
      features: ["كل شيء في الأساسية", "مراقب الأسعار", "5 منافسين", "تقارير قياسية"],
      cta: "ابدأ الأعمال",
      isPopular: true
    },
    {
      name: "الوكالات",
      price: "$299",
      desc: "للوكالات التي تدير عملاء متعددين.",
      features: ["كل شيء في الأعمال", "صحة العلامة", "منافسين غير محدودين", "تقارير White Label"],
      cta: "ابدأ الوكالات",
      isPopular: false
    },
    {
      name: "الشركات الكبرى",
      price: "مخصص",
      desc: "حلول مصممة للمؤسسات الكبيرة.",
      features: ["وصول API", "تكامل مخصص", "مدير حساب مخصص", "اتفاقية مستوى الخدمة"],
      cta: "تواصل معنا",
      isPopular: false
    }
  ];

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? 'Pricing' : 'الأسعار'} - Markeet Scope</title>
      </Helmet>

      <div className="min-h-screen bg-[#071421] py-32 font-arabic text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-20">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">{language === 'en' ? 'Simple, Transparent Pricing' : 'أسعار بسيطة وشفافة'}</h1>
            <p className="text-gray-400 text-xl">{language === 'en' ? 'Choose the plan that fits your growth.' : 'اختر الخطة التي تناسب نموك.'}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-24">
            {plans.map((plan, idx) => (
              <PricingCard key={idx} plan={plan} />
            ))}
          </div>

          {/* Comparison Table */}
          <div className="max-w-5xl mx-auto bg-[#0F2439] rounded-3xl p-8 border border-[#1E3A5F] overflow-x-auto">
             <h3 className="text-2xl font-bold mb-8 text-center">{language === 'en' ? 'Feature Comparison' : 'مقارنة المميزات'}</h3>
             <table className="w-full min-w-[600px]">
                <thead>
                   <tr className="border-b border-[#1E3A5F]">
                      <th className="text-left rtl:text-right p-4 text-gray-400 font-medium">Feature</th>
                      <th className="p-4 text-white">Basic</th>
                      <th className="p-4 text-[#3EC7E0]">Business</th>
                      <th className="p-4 text-white">Agencies</th>
                   </tr>
                </thead>
                <tbody className="text-sm">
                   {[
                     { name: "Ads Library", basic: true, bus: true, agn: true },
                     { name: "Competitor Tracking", basic: "1", bus: "5", agn: "Unlimited" },
                     { name: "Price Monitor", basic: false, bus: true, agn: true },
                     { name: "White Label", basic: false, bus: false, agn: true },
                     { name: "API Access", basic: false, bus: false, agn: "Add-on" },
                   ].map((row, i) => (
                      <tr key={i} className="border-b border-[#1E3A5F] hover:bg-[#1E3A5F]/20 transition-colors">
                         <td className="p-4 font-medium text-gray-300">{row.name}</td>
                         <td className="p-4 text-center">
                            {typeof row.basic === 'boolean' ? (row.basic ? <CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-gray-600 mx-auto" />) : row.basic}
                         </td>
                         <td className="p-4 text-center bg-[#3EC7E0]/5">
                            {typeof row.bus === 'boolean' ? (row.bus ? <CheckCircle2 className="w-5 h-5 text-[#3EC7E0] mx-auto" /> : <X className="w-5 h-5 text-gray-600 mx-auto" />) : row.bus}
                         </td>
                         <td className="p-4 text-center">
                            {typeof row.agn === 'boolean' ? (row.agn ? <CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-gray-600 mx-auto" />) : row.agn}
                         </td>
                      </tr>
                   ))}
                </tbody>
             </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Pricing;
