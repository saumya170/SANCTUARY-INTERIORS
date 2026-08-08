import React from 'react';
import { ArrowRight, Award, Building2, Calendar, MapPin } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface AboutSectionProps {
  onOpenStory: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenStory }) => {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#F9F8F6] text-[#1A1A1A] relative overflow-hidden border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Split Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Large Editorial Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-none border border-[#1A1A1A]/10 group">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"
                alt="Studio Architectural Philosophy - Living Lounge"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
            </div>

            {/* Floating Architectural Badge */}
            <div className="absolute -bottom-6 -right-6 hidden sm:block bg-[#1A1A1A] text-white p-6 max-w-xs border border-[#C5A27D]/30 shadow-2xl">
              <p className="font-serif italic text-lg text-[#C5A27D] mb-1">
                "Materiality, Light & Purpose"
              </p>
              <p className="text-[10px] font-sans text-stone-400 uppercase tracking-[0.2em]">
                Core Design Pillars
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Text */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="inline-flex items-center space-x-2 text-[10px] font-sans uppercase tracking-[0.4em] text-[#C5A27D] font-bold">
              <span className="w-8 h-[1px] bg-[#C5A27D]" />
              <span>OUR PHILOSOPHY</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-tight text-[#1A1A1A] italic text-balance">
              {STUDIO_INFO.aboutTitle}
            </h2>

            <div className="space-y-4 font-sans text-[#1A1A1A]/70 font-light leading-relaxed text-sm sm:text-base">
              {STUDIO_INFO.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-4">
              <button
                onClick={onOpenStory}
                className="inline-flex items-center space-x-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A] hover:text-[#C5A27D] transition-colors group"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Statistics Band */}
        <div className="mt-20 pt-16 border-t border-[#1A1A1A]/10 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center md:items-start p-4">
            <div className="flex items-center space-x-2 text-[#C5A27D] mb-2">
              <Calendar className="w-4 h-4" />
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#C5A27D]">
                10+
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/60 font-medium">
              Years Excellence
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start p-4">
            <div className="flex items-center space-x-2 text-[#C5A27D] mb-2">
              <Building2 className="w-4 h-4" />
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#C5A27D]">
                150+
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/60 font-medium">
              Projects Completed
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start p-4">
            <div className="flex items-center space-x-2 text-[#C5A27D] mb-2">
              <Award className="w-4 h-4" />
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#C5A27D]">
                25+
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/60 font-medium">
              Design Awards
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start p-4">
            <div className="flex items-center space-x-2 text-[#C5A27D] mb-2">
              <MapPin className="w-4 h-4" />
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#C5A27D]">
                12
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/60 font-medium">
              Cities Served
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
