
import React from 'react';
import DashboardModule from '@/components/Dashboard/DashboardModule';
import { Tag, Bell, ShoppingCart, History } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const PriceMonitorModule = () => {
  const { language } = useLanguage();

  const data = {
    title: language === 'en' ? "Price Monitor" : "مراقب الأسعار",
    description: language === 'en' ? "Track product prices across e-commerce platforms." : "تتبع أسعار المنتجات عبر منصات التجارة الإلكترونية.",
    icon: Tag,
    color: "#22C55E", // Green
    kpiData: [
      { label: language === 'en' ? "Products Tracked" : "منتجات مراقبة", value: "342", change: "+12", trend: "up" },
      { label: language === 'en' ? "Price Changes" : "تغيرات الأسعار", value: "28", change: "+5", trend: "down" }, // down usually implies alerts
      { label: language === 'en' ? "Discounts Found" : "خصومات مكتشفة", value: "15", change: "+3", trend: "up" },
      { label: language === 'en' ? "Stock Alerts" : "تنبيهات المخزون", value: "4", change: "-1", trend: "up" }
    ],
    chartData: {
      title: language === 'en' ? "Price Fluctuations" : "تقلبات الأسعار",
      type: "line",
      data: [
        { label: 'Mon', value: 90 },
        { label: 'Tue', value: 88 },
        { label: 'Wed', value: 88 },
        { label: 'Thu', value: 85 },
        { label: 'Fri', value: 85 },
        { label: 'Sat', value: 82 }
      ]
    },
    actions: {
      main: language === 'en' ? "Add Product" : "إضافة منتج",
      list: [
        { label: language === 'en' ? "Price Alerts" : "تنبيهات السعر", icon: Bell },
        { label: language === 'en' ? "Compare Markets" : "مقارنة الأسواق", icon: ShoppingCart },
        { label: language === 'en' ? "History Log" : "سجل التاريخ", icon: History },
      ]
    },
    recentUpdates: [
      { title: "iPhone 15 price dropped by 5%", time: "4 hours ago" },
      { title: "Samsung S24 out of stock", time: "6 hours ago" },
      { title: "New competitor pricing detected", time: "1 day ago" },
    ]
  };

  return <DashboardModule {...data} />;
};

export default PriceMonitorModule;
