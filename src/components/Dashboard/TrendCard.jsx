
import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, MessageCircle, Eye } from 'lucide-react';

const TrendCard = ({ trend, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="flex items-center gap-4 p-3 rounded-lg hover:bg-[#16E0F6]/5 transition-colors border-b border-[#1E3A5F] last:border-0"
    >
      <div className="text-2xl font-bold text-[#1E3A5F] w-6 text-center">
        #{index + 1}
      </div>
      
      <div className="flex-1 min-w-0">
        <h4 className="text-white font-medium truncate">{trend.title}</h4>
        <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
          <span className="bg-[#1E3A5F] px-2 py-0.5 rounded text-[#16E0F6]">{trend.platform}</span>
          <span>{trend.category}</span>
        </div>
      </div>
      
      <div className="text-right hidden sm:block">
        <div className="flex items-center gap-1 text-[#16E0F6] text-sm font-bold">
          <TrendingUp className="w-3 h-3" /> {trend.growth}
        </div>
        <div className="text-xs text-gray-500 mt-0.5">{trend.volume} posts</div>
      </div>
    </motion.div>
  );
};

export default TrendCard;
