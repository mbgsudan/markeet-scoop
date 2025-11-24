
import React from 'react';
import ProductTemplate from '@/components/ProductTemplate';
import { useLanguage } from '@/contexts/LanguageContext';
import { Target, TrendingUp, Bell, Shield, Activity, Zap } from 'lucide-react';

const CompetitorTracking = () => {
  const { language } = useLanguage();
  
  const content = language === 'en' ? {
    title: "Competitor Tracking",
    desc: "Stay ahead of the competition with real-time monitoring. Track their social growth, engagement rates, and content strategy shifts instantly.",
    features: [
      { title: "Real-Time Alerts", description: "Instant notifications for major competitor moves.", icon: Bell },
      { title: "Growth Benchmarking", description: "Compare your follower growth vs top 5 rivals.", icon: TrendingUp },
      { title: "Content Strategy", description: "Identify their top-performing content pillars.", icon: Target },
      { title: "Engagement Rate", description: "Track interaction metrics across all platforms.", icon: Activity },
      { title: "SWOT Analysis", description: "Automated strengths and weaknesses reports.", icon: Shield },
      { title: "Quick Wins", description: "AI suggestions to outperform rivals.", icon: Zap }
    ],
    useCases: [
      { title: "Market Positioning", desc: "Understand exactly where you stand compared to key players." },
      { title: "Strategy Adjustment", desc: "Pivot your strategy based on competitor failures or successes." },
      { title: "Share of Voice", desc: "Measure how much you dominate the conversation vs others." }
    ]
  } : {
    title: "تتبع المنافسين",
    desc: "ابق متقدماً على المنافسة مع المراقبة الفورية. تتبع نموهم الاجتماعي، معدلات التفاعل، وتحولات استراتيجية المحتوى لحظياً.",
    features: [
      { title: "تنبيهات فورية", description: "إشعارات فورية لتحركات المنافسين الرئيسية.", icon: Bell },
      { title: "مقارنة النمو", description: "قارن نمو متابعيك مقابل أفضل 5 منافسين.", icon: TrendingUp },
      { title: "استراتيجية المحتوى", description: "حدد ركائز المحتوى الأفضل أداءً لديهم.", icon: Target },
      { title: "معدل التفاعل", description: "تتبع مقاييس التفاعل عبر جميع المنصات.", icon: Activity },
      { title: "تحليل SWOT", description: "تقارير آلية لنقاط القوة والضعف.", icon: Shield },
      { title: "فوز سريع", description: "اقتراحات ذكية للتفوق على المنافسين.", icon: Zap }
    ],
    useCases: [
      { title: "التموضع السوقي", desc: "افهم بالضبط مكانتك مقارنة باللاعبين الرئيسيين." },
      { title: "تعديل الاستراتيجية", desc: "عدل استراتيجيتك بناءً على نجاحات أو إخفاقات المنافسين." },
      { title: "حصة الصوت", desc: "قس مدى هيمنتك على المحادثة مقابل الآخرين." }
    ]
  };

  return <ProductTemplate title={content.title} description={content.desc} features={content.features} useCases={content.useCases} />;
};

export default CompetitorTracking;
