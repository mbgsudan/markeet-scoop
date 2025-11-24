
import React from 'react';

export const CardSkeleton = () => (
  <div className="bg-[#1A1F25] rounded-xl p-6 border border-white/5 animate-pulse">
    <div className="flex items-center justify-between mb-4">
      <div className="w-12 h-12 bg-white/5 rounded-lg"></div>
      <div className="w-16 h-8 bg-white/5 rounded"></div>
    </div>
    <div className="w-24 h-4 bg-white/5 rounded mb-2"></div>
    <div className="w-full h-2 bg-white/5 rounded"></div>
  </div>
);

export const ChartSkeleton = () => (
  <div className="bg-[#1A1F25] rounded-xl p-8 border border-white/5 animate-pulse h-[400px] flex flex-col">
    <div className="w-48 h-6 bg-white/5 rounded mb-8"></div>
    <div className="flex-1 flex items-end gap-4">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="flex-1 bg-white/5 rounded-t-sm" style={{ height: `${Math.random() * 60 + 20}%` }}></div>
      ))}
    </div>
  </div>
);

export const TableRowSkeleton = () => (
  <div className="flex items-center gap-4 py-4 border-b border-white/5 animate-pulse">
    <div className="w-10 h-10 rounded-full bg-white/5"></div>
    <div className="flex-1 space-y-2">
      <div className="w-32 h-4 bg-white/5 rounded"></div>
      <div className="w-24 h-3 bg-white/5 rounded"></div>
    </div>
    <div className="w-16 h-6 bg-white/5 rounded"></div>
  </div>
);

export const AdCardSkeleton = () => (
  <div className="bg-[#1A1F25] rounded-xl overflow-hidden border border-white/5 animate-pulse">
    <div className="aspect-video bg-white/5"></div>
    <div className="p-5 space-y-4">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-full bg-white/5"></div>
        <div className="flex-1 space-y-2">
          <div className="w-3/4 h-4 bg-white/5 rounded"></div>
          <div className="w-1/2 h-3 bg-white/5 rounded"></div>
        </div>
      </div>
      <div className="w-full h-16 bg-white/5 rounded"></div>
      <div className="flex gap-2">
        <div className="flex-1 h-8 bg-white/5 rounded"></div>
        <div className="flex-1 h-8 bg-white/5 rounded"></div>
      </div>
    </div>
  </div>
);
