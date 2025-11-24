
import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowUpRight, Calendar } from 'lucide-react';

const CampaignsHistoryTable = ({ campaigns }) => {
  const { language } = useLanguage();

  return (
    <div className="bg-[#0F2439] border border-[#1E3A5F] rounded-xl overflow-hidden">
      <div className="p-4 border-b border-[#1E3A5F] flex justify-between items-center">
        <h3 className="font-bold text-white">
          {language === 'en' ? 'Campaign History' : 'سجل الحملات'}
        </h3>
        <span className="text-xs bg-[#1E3A5F] text-[#16E0F6] px-2 py-1 rounded">
          {campaigns.length} {language === 'en' ? 'Total' : 'إجمالي'}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left rtl:text-right">
          <thead className="text-xs text-gray-400 uppercase bg-[#071421] border-b border-[#1E3A5F]">
            <tr>
              <th className="px-6 py-3">{language === 'en' ? 'Campaign Name' : 'اسم الحملة'}</th>
              <th className="px-6 py-3">{language === 'en' ? 'Brand' : 'العلامة التجارية'}</th>
              <th className="px-6 py-3">{language === 'en' ? 'Results' : 'النتائج'}</th>
              <th className="px-6 py-3">{language === 'en' ? 'Engagement' : 'التفاعل'}</th>
              <th className="px-6 py-3">{language === 'en' ? 'Date' : 'التاريخ'}</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((campaign, index) => (
              <tr key={index} className="border-b border-[#1E3A5F] hover:bg-[#1E3A5F]/50 transition-colors last:border-0">
                <td className="px-6 py-4 font-medium text-white">{campaign.name}</td>
                <td className="px-6 py-4 text-gray-300">{campaign.brand}</td>
                <td className="px-6 py-4 text-[#16E0F6] font-bold">{campaign.results}</td>
                <td className="px-6 py-4">
                  <span className="bg-green-500/10 text-green-400 px-2 py-0.5 rounded text-xs font-bold flex items-center w-fit gap-1">
                    {campaign.engagement} <ArrowUpRight className="w-3 h-3" />
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-400 flex items-center gap-2">
                   <Calendar className="w-3 h-3" /> {campaign.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CampaignsHistoryTable;
