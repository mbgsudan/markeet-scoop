
import React from 'react';
import { motion } from 'framer-motion';
import { Brain, ThumbsUp, ThumbsDown, Lightbulb, Target } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const AIAnalysisSection = ({ analysis }) => {
  const { language } = useLanguage();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#0F2439] border border-[#1E3A5F] rounded-xl p-6 mb-8 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-[#16E0F6] to-[#2EA3F2]"></div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-[#16E0F6]/10 flex items-center justify-center">
          <Brain className="w-6 h-6 text-[#16E0F6]" />
        </div>
        <h2 className="text-xl font-bold text-white">
          {language === 'en' ? 'AI Intelligence Analysis' : 'تحليل الذكاء الاصطناعي'}
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Strengths */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-green-400 font-bold border-b border-[#1E3A5F] pb-2">
            <ThumbsUp className="w-4 h-4" />
            {language === 'en' ? 'Strengths' : 'نقاط القوة'}
          </div>
          <ul className="space-y-2">
            {analysis.strengths.map((item, i) => (
              <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0"></span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-red-400 font-bold border-b border-[#1E3A5F] pb-2">
            <ThumbsDown className="w-4 h-4" />
            {language === 'en' ? 'Weaknesses' : 'نقاط الضعف'}
          </div>
          <ul className="space-y-2">
            {analysis.weaknesses.map((item, i) => (
              <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0"></span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Recommendations */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[#16E0F6] font-bold border-b border-[#1E3A5F] pb-2">
            <Lightbulb className="w-4 h-4" />
            {language === 'en' ? 'Recommendations' : 'التوصيات'}
          </div>
          <ul className="space-y-2">
            {analysis.recommendations.map((item, i) => (
              <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16E0F6] mt-1.5 shrink-0"></span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default AIAnalysisSection;
