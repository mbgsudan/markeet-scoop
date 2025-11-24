
import React from 'react';

export const SimpleBarChart = ({ data, color = "#16E0F6", height = "h-48" }) => {
  const max = Math.max(...data.map(d => d.value));
  
  return (
    <div className={`w-full ${height} flex items-end justify-between gap-2 pt-4`}>
      {data.map((d, i) => (
        <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
          <div className="relative w-full flex justify-center h-full items-end">
             <div 
               className="w-full max-w-[20px] bg-[#1E3A5F] rounded-t-sm transition-all duration-500 group-hover:bg-opacity-80 relative overflow-hidden"
               style={{ height: `${(d.value / max) * 100}%` }}
             >
               <div className="absolute bottom-0 left-0 right-0 top-0 bg-gradient-to-t from-transparent to-[rgba(255,255,255,0.1)]"></div>
               <div className="absolute bottom-0 left-0 right-0 h-1" style={{ backgroundColor: color }}></div>
             </div>
             {/* Tooltip */}
             <div className="absolute -top-8 bg-[#071421] text-white text-xs px-2 py-1 rounded border border-[#1E3A5F] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
               {d.value}
             </div>
          </div>
          <span className="text-[10px] text-gray-500 truncate max-w-full">{d.label}</span>
        </div>
      ))}
    </div>
  );
};

export const SimpleLineChart = ({ data, color = "#16E0F6", height = "h-48" }) => {
  const max = Math.max(...data.map(d => d.value));
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - ((d.value / max) * 100);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className={`w-full ${height} relative pt-4`}>
      <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.2" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path 
          d={`M0,100 ${points.split(' ').map(p => `L${p}`).join(' ')} L100,100 Z`} 
          fill={`url(#gradient-${color})`} 
        />
        <polyline 
          fill="none" 
          stroke={color} 
          strokeWidth="2" 
          points={points} 
          vectorEffect="non-scaling-stroke"
        />
        {data.map((d, i) => {
          const x = (i / (data.length - 1)) * 100;
          const y = 100 - ((d.value / max) * 100);
          return (
            <circle 
              key={i}
              cx={x} 
              cy={y} 
              r="3" 
              fill="#071421" 
              stroke={color} 
              strokeWidth="2"
              className="hover:r-5 transition-all cursor-pointer"
              vectorEffect="non-scaling-stroke"
            >
              <title>{`${d.label}: ${d.value}`}</title>
            </circle>
          );
        })}
      </svg>
    </div>
  );
};
