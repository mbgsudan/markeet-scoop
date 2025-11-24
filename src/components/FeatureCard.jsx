
import React from 'react';
import { motion } from 'framer-motion';

const FeatureCard = ({ title, description, icon: Icon, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="bg-[#0F2439] p-6 rounded-xl border border-[#1E3A5F] hover:border-[#3EC7E0]/50 transition-colors group"
    >
      <div className="w-12 h-12 bg-[#071421] rounded-lg flex items-center justify-center mb-4 text-[#3EC7E0] group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default FeatureCard;
