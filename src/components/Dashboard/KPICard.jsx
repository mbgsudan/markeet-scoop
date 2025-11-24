
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

const KPICard = ({ icon: Icon, label, value, subtext, change, trend, color, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-[#0F2439] rounded-2xl p-6 border border-[#1E3A5F] hover:border-[#16E0F6]/50 transition-all group relative overflow-hidden"
    >
      {/* Decorative Gradient Glow */}
      <div className={`absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br ${color} to-transparent opacity-5 blur-3xl rounded-full pointer-events-none`}></div>
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className="w-12 h-12 rounded-xl bg-[#071421] border border-[#1E3A5F] flex items-center justify-center text-[#16E0F6] shadow-md group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-6 h-6" />
        </div>
        {change && (
          <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${
            trend === 'up' ? 'bg-green-500/10 text-green-400' : 
            trend === 'down' ? 'bg-red-500/10 text-red-400' : 'bg-gray-500/10 text-gray-400'
          }`}>
            {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : 
             trend === 'down' ? <ArrowDownRight className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
            {change}
          </div>
        )}
      </div>
      
      <div className="relative z-10">
        <h3 className="text-3xl font-bold text-white mb-1 tracking-tight">{value}</h3>
        <p className="text-gray-400 text-sm font-medium mb-1">{label}</p>
        {subtext && <p className="text-[10px] text-gray-500">{subtext}</p>}
      </div>
    </motion.div>
  );
};

export default KPICard;
