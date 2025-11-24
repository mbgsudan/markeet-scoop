
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

const KPIMetricsSection = ({ metrics, color = "#16E0F6" }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
      {metrics.map((metric, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-[#0F2439] border border-[#1E3A5F] rounded-xl p-4 relative overflow-hidden group"
        >
          <div className="flex items-center justify-between mb-2">
            <metric.icon className="w-5 h-5" style={{ color: color }} />
            {metric.trend && (
               <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 ${
                 metric.trendDirection === 'up' ? 'bg-green-500/10 text-green-400' : 
                 metric.trendDirection === 'down' ? 'bg-red-500/10 text-red-400' : 'bg-gray-500/10 text-gray-400'
               }`}>
                 {metric.trendDirection === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                 {metric.trend}
               </span>
            )}
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">{metric.value}</h3>
          <p className="text-xs text-gray-400 font-medium">{metric.label}</p>
          <div className="absolute top-0 right-0 p-8 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        </motion.div>
      ))}
    </div>
  );
};

export default KPIMetricsSection;
