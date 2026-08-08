import React from 'react';
import { STUDIO_INFO } from '../data/studioData';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0D0C0C] text-stone-400 py-16 border-t border-white/10 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-serif text-2xl font-bold tracking-widest text-white uppercase block">
              SANCTUARY INTERIORS
            </span>
            <p className="text-stone-400 text-xs font-light max-w-sm leading-relaxed">
              An architectural interior studio crafting bespoke, high-end environments defined by light, proportion, material tactile honesty, and functional luxury.
            </p>
            <p className="text-[10px] uppercase tracking-widest text-[#C5A059] font-medium">
              {STUDIO_INFO.contact.cities}
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-[10px] uppercase tracking-widest text-white font-bold">Navigation</p>
            <ul className="space-y-2 text-stone-400">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Philosophy
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Design Services
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  Selected Work
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  Methodology
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Book Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-[10px] uppercase tracking-widest text-white font-bold">Studio Headquarters</p>
            <p className="text-stone-300 font-light leading-relaxed">{STUDIO_INFO.contact.address}</p>
            <div className="pt-2 text-stone-300 font-mono">
              <p>{STUDIO_INFO.contact.email}</p>
              <p>{STUDIO_INFO.contact.phone}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} SANCTUARY INTERIORS. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <span>Bespoke Architectural Interiors</span>
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-1 text-stone-400 hover:text-white transition-colors uppercase tracking-wider text-[10px]"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
