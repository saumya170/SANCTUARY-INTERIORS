import React from 'react';
import { Compass, Ruler, Sparkles, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';
import { STUDIO_BENEFITS } from '../data/studioData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass':
        return <Compass className="w-6 h-6 text-[#C5A059]" />;
      case 'Ruler':
        return <Ruler className="w-6 h-6 text-[#C5A059]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#C5A059]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#C5A059]" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-[#C5A059]" />;
      case 'CheckCircle2':
      default:
        return <CheckCircle2 className="w-6 h-6 text-[#C5A059]" />;
    }
  };

  return (
    <section className="py-24 md:py-32 bg-[#141312] text-white relative overflow-hidden">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-[11px] font-sans uppercase tracking-[0.25em] text-[#E8D1A7]">
            <span className="w-8 h-[1px] bg-[#C5A059]" />
            <span>THE ATELIER ADVANTAGE</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-white leading-tight">
            Designed With Intention.
          </h2>
          <p className="font-sans text-stone-400 text-sm sm:text-base font-light leading-relaxed">
            We reject off-the-shelf formulas in favor of meticulous architectural craftsmanship, custom material integrity, and stress-free project execution.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {STUDIO_BENEFITS.map((benefit) => (
            <div
              key={benefit.id}
              className="p-8 bg-[#1A1918] border border-white/10 hover:border-[#C5A059]/50 transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="p-3 bg-white/5 w-fit rounded-sm mb-6 group-hover:bg-[#C5A059]/20 transition-colors">
                {getIcon(benefit.icon)}
              </div>
              <h3 className="font-serif text-2xl font-normal text-white mb-3 group-hover:text-[#E8D1A7] transition-colors">
                {benefit.title}
              </h3>
              <p className="font-sans text-stone-400 text-xs sm:text-sm font-light leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
