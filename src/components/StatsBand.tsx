import React from 'react';
import { STUDIO_INFO } from '../data/studioData';

export const StatsBand: React.FC = () => {
  return (
    <section className="bg-[#141312] text-white py-16 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {STUDIO_INFO.stats.map((stat, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center p-4 text-center ${
                idx > 0 ? 'pt-6 md:pt-4' : ''
              }`}
            >
              <span className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#E8D1A7] font-normal tracking-tight mb-2">
                {stat.value}
              </span>
              <span className="text-xs uppercase tracking-[0.2em] font-sans text-stone-400 font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
