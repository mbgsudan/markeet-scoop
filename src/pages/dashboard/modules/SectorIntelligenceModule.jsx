
import React from 'react';
import DashboardModule from '@/components/Dashboard/DashboardModule';
import { PieChart, Map, Globe, Briefcase } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const SectorIntelligenceModule = () => {
  const { language } = useLanguage();

  const data = {
    title: language === 'en' ? "Sector Intelligence" : "ذكاء القطاعات",
    description: language === 'en' ? "Deep insights into market sectors, trends, and consumer behavior." : "رؤى عميقة في قطاعات السوق، الاتجاهات، وسلوك المستهلك.",
    icon: PieChart,
    color: "#A855F7", // Purple
    kpiData: [
      { label: language === 'en' ? "Market Size" : "حجم السوق", value: "$4.2B", change: "+5%", trend: "up" },
      { label: language === 'en' ? "Growth Rate" : "معدل النمو", value: "8.4%", change: "+1.2%", trend: "up" },
      { label: language === 'en' ? "Key Players" : "اللاعبين الرئيسيين", value: "14", change: "+2", trend: "up" },
      { label: language === 'en' ? "Digital Penetration" : "الاختراق الرقمي", value: "45%", change: "+3%", trend: "up" }
    ],
    chartData: {
      title: language === 'en' ? "Market Share Distribution" : "توزيع حصة السوق",
      type: "bar",
      data: [
        { label: 'Telecom', value: 85 },
        { label: 'Banking', value: 65 },
        { label: 'Retail', value: 45 },
        { label: 'Food', value: 90 },
        { label: 'Tech', value: 30 }
      ]
    },
    actions: {
      main: language === 'en' ? "New Analysis" : "تحليل جديد",
      list: [
        { label: language === 'en' ? "Regional Heatmap" : "خريطة حرارية إقليمية", icon: Map },
        { label: language === 'en' ? "Consumer Demographics" : "ديموغرافيا المستهلك", icon: Globe },
        { label: language === 'en' ? "Industry Reports" : "تقارير الصناعة", icon: Briefcase },
      ]
    },
    recentUpdates: [
      { title: "Telecom sector report Q3 available", time: "Just now" },
      { title: "New regulation in Banking sector", time: "2 days ago" },
      { title: "Retail consumer index updated", time: "3 days ago" },
    ]
  };

  return <DashboardModule {...data} />;
};

export default SectorIntelligenceModule;
