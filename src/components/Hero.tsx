import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface HeroProps {
  onExploreProjects: () => void;
  onBookConsultation: () => void;
  onOpenStyleQuiz: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreProjects,
  onBookConsultation,
  onOpenStyleQuiz,
}) => {
  return (
    <section id="home" className="relative h-screen min-h-[680px] w-full flex items-center justify-center overflow-hidden bg-[#141312]">
      {/* Background Image with Zoom & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85"
          alt="Luxury Architectural Living Room"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-105 animate-[pulse_10s_ease-in-out_infinite] opacity-65 transition-transform duration-1000"
        />
        {/* Subtle Gradient Overlays for legibility and luxury depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141312] via-[#141312]/40 to-[#141312]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141312]/80 via-transparent to-[#141312]/60" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center text-white pt-20 flex flex-col items-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-sans uppercase tracking-[0.4em] text-[#C5A27D] font-bold mb-6 animate-fade-in">
          <Sparkles className="w-3 h-3 text-[#C5A27D]" />
          <span>{STUDIO_INFO.heroEyebrow}</span>
        </div>

        {/* Main Heading */}
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl font-normal leading-[0.95] tracking-tight mb-8 max-w-4xl text-balance italic">
          Spaces Designed <br className="hidden sm:inline" />
          <span className="not-italic text-[#C5A27D]">Around You.</span>
        </h1>

        {/* Supporting Text */}
        <p className="font-sans text-stone-300 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-2xl mb-10 text-balance opacity-85">
          {STUDIO_INFO.heroSubheading}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full max-w-md">
          <button
            onClick={onExploreProjects}
            className="w-full sm:w-auto px-8 py-4 bg-[#C5A27D] text-white text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:bg-white hover:text-[#1A1A1A] shadow-md"
          >
            Explore Our Projects
          </button>
          <button
            onClick={onBookConsultation}
            className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#1A1A1A] hover:border-[#1A1A1A]"
          >
            Book a Consultation
          </button>
        </div>

        {/* Style Quiz Badge */}
        <button
          onClick={onOpenStyleQuiz}
          className="mt-8 text-[11px] text-stone-300 hover:text-[#C5A27D] transition-colors underline underline-offset-4 tracking-widest uppercase font-medium"
        >
          Unsure where to start? Take our 1-min Design Style Quiz →
        </button>
      </div>

      {/* Subtle Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-stone-400 hover:text-white transition-colors flex flex-col items-center space-y-2 group"
        aria-label="Scroll to About Section"
      >
        <span className="text-[10px] uppercase tracking-[0.25em] text-stone-400 group-hover:text-stone-200">
          Scroll
        </span>
        <div className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-[#C5A059] rounded-full animate-bounce" />
        </div>
      </a>
    </section>
  );
};
