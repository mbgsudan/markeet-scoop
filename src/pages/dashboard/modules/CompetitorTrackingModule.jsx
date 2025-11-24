
import React from 'react';
import DashboardModule from '@/components/Dashboard/DashboardModule';
import { Target, Users, TrendingUp, BarChart } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const CompetitorTrackingModule = () => {
  const { language } = useLanguage();

  const data = {
    title: language === 'en' ? "Competitor Tracking" : "تتبع المنافسين",
    description: language === 'en' ? "Monitor rival strategies and performance metrics in real-time." : "راقب استراتيجيات المنافسين ومقاييس الأداء في الوقت الفعلي.",
    icon: Target,
    color: "#F97316", // Orange
    kpiData: [
      { label: language === 'en' ? "Competitors" : "المنافسين", value: "5", change: "0", trend: "neutral" },
      { label: language === 'en' ? "Avg Engagement" : "متوسط التفاعل", value: "4.2%", change: "+0.5%", trend: "up" },
      { label: language === 'en' ? "Share of Voice" : "حصة الصوت", value: "22%", change: "-1.2%", trend: "down" },
      { label: language === 'en' ? "Post Frequency" : "تكرار النشر", value: "2.4/day", change: "+0.2", trend: "up" }
    ],
    chartData: {
      title: language === 'en' ? "Engagement Comparison" : "مقارنة التفاعل",
      type: "line",
      data: [
        { label: 'Week 1', value: 65 },
        { label: 'Week 2', value: 59 },
        { label: 'Week 3', value: 80 },
        { label: 'Week 4', value: 81 },
        { label: 'Week 5', value: 56 },
        { label: 'Week 6', value: 95 },
        { label: 'Now', value: 100 }
      ]
    },
    actions: {
      main: language === 'en' ? "Add Competitor" : "إضافة منافس",
      list: [
        { label: language === 'en' ? "Compare Growth" : "مقارنة النمو", icon: TrendingUp },
        { label: language === 'en' ? "Audience Overlap" : "تداخل الجمهور", icon: Users },
        { label: language === 'en' ? "Content Benchmarking" : "قياس المحتوى", icon: BarChart },
      ]
    },
    recentUpdates: [
      { title: "Competitor A posted viral content", time: "1 hour ago" },
      { title: "Competitor B changed bio link", time: "3 hours ago" },
      { title: "Competitor C engagement spiked", time: "12 hours ago" },
      { title: "Competitor A launched ad campaign", time: "1 day ago" }
    ]
  };

  return <DashboardModule {...data} />;
};

export default CompetitorTrackingModule;
