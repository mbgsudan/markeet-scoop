
import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowRight, Download, RefreshCw, Plus, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SimpleBarChart, SimpleLineChart } from './SimpleCharts';

const DashboardModule = ({ 
  title, 
  description, 
  icon: Icon, 
  kpiData, 
  chartData, 
  recentUpdates, 
  actions, 
  color = "#16E0F6" 
}) => {
  const { language } = useLanguage();

  return (
    <div className="space-y-6 pb-10">
      {/* Module Header */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#0F2439] border border-[#1E3A5F] rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <div className={`w-16 h-16 rounded-xl flex items-center justify-center bg-[#071421] border border-[#1E3A5F]`} style={{ color: color }}>
            <Icon className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{title}</h1>
            <p className="text-gray-400 text-sm">{description}</p>
          </div>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          {actions.main && (
            <Button className="flex-1 md:flex-none gap-2 font-bold" style={{ backgroundColor: color, color: '#071421' }}>
              <Plus className="w-4 h-4" /> {actions.main}
            </Button>
          )}
          <Button variant="outline" className="border-[#1E3A5F] text-white hover:bg-[#1E3A5F]">
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="bg-[#0F2439] border border-[#1E3A5F] rounded-xl p-5 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-10 opacity-5 rounded-full -translate-y-1/2 translate-x-1/2" style={{ backgroundColor: color }}></div>
            <div className="flex justify-between items-start mb-2">
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">{kpi.label}</p>
              <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${kpi.trend === 'up' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                {kpi.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white">{kpi.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Chart Section */}
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-[#0F2439] border border-[#1E3A5F] rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-white">{chartData.title}</h3>
            <select className="bg-[#071421] border border-[#1E3A5F] text-gray-400 text-xs rounded-lg px-2 py-1 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          {chartData.type === 'bar' ? (
            <SimpleBarChart data={chartData.data} color={color} />
          ) : (
            <SimpleLineChart data={chartData.data} color={color} />
          )}
        </motion.div>

        {/* Operations & Updates Side */}
        <div className="space-y-6">
          
          {/* Operations */}
          <motion.div 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#0F2439] border border-[#1E3A5F] rounded-xl p-6"
          >
             <h3 className="font-bold text-white mb-4">{language === 'en' ? 'Quick Actions' : 'إجراءات سريعة'}</h3>
             <div className="grid grid-cols-1 gap-3">
               {actions.list.map((action, idx) => (
                 <button 
                   key={idx}
                   className="w-full flex items-center justify-between p-3 rounded-lg bg-[#071421] border border-[#1E3A5F] text-gray-300 hover:border-[#16E0F6] hover:text-[#16E0F6] transition-all group"
                 >
                   <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded bg-[#1E3A5F] flex items-center justify-center group-hover:bg-[#16E0F6] group-hover:text-[#071421] transition-colors">
                       <action.icon className="w-4 h-4" />
                     </div>
                     <span className="text-sm font-medium">{action.label}</span>
                   </div>
                   <ArrowRight className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${language === 'ar' ? 'rotate-180' : ''}`} />
                 </button>
               ))}
             </div>
          </motion.div>

          {/* Last Updates */}
          <motion.div 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[#0F2439] border border-[#1E3A5F] rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
               <h3 className="font-bold text-white">{language === 'en' ? 'Recent Updates' : 'آخر التحديثات'}</h3>
               <Button variant="ghost" size="icon" className="h-6 w-6 text-gray-400"><RefreshCw className="w-3 h-3" /></Button>
            </div>
            <div className="space-y-3">
              {recentUpdates.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 pb-3 border-b border-[#1E3A5F] last:border-0 last:pb-0">
                  <div className="w-2 h-2 mt-1.5 rounded-full" style={{ backgroundColor: color }}></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-300 font-medium line-clamp-1">{item.title}</p>
                    <p className="text-xs text-gray-500">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default DashboardModule;
