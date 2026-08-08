import React from 'react';
import { X, Award, ShieldCheck, Compass } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookConsultation: () => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({ isOpen, onClose, onBookConsultation }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FAF8F5] text-[#1A1A1A] max-w-3xl w-full p-6 sm:p-12 relative border border-[#E8E2D5] shadow-2xl my-8">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-stone-500 hover:text-black transition-colors"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="space-y-6">
          <div className="inline-flex items-center space-x-2 text-[10px] font-sans uppercase tracking-[0.25em] text-[#C5A059]">
            <Compass className="w-3.5 h-3.5" />
            <span>STUDIO HERITAGE & VISION</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] font-normal italic">
            "We sculpt spaces that elevate the human experience."
          </h2>

          <div className="space-y-4 font-sans text-stone-700 text-sm sm:text-base font-light leading-relaxed">
            <p>
              Sanctuary Interiors was founded over a decade ago with a singular, uncompromising vision: to design architectural interiors where purity of form, tactile honesty of materials, and poetic natural light come together seamlessly.
            </p>
            <p>
              We believe that true luxury does not reside in loud ornamentation or superficial trends, but in the quiet perfection of proportions, 1mm reveal joinery details, and environments crafted intentionally around how you live, rest, work, and host.
            </p>
            <p>
              Having executed over 150 private residences, penthouses, villas, and boutique commercial venues across India and internationally, our studio maintains direct relationship networks with master quarries in Carrara and Jaipur, timber mills in Scandinavia, and heritage bronze artisans.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E8E2D5]">
            <div className="p-4 bg-[#F5F2EC] border border-[#E8E2D5]">
              <span className="font-serif text-2xl text-[#C5A059]">100%</span>
              <p className="text-[10px] uppercase font-sans tracking-widest text-stone-600 mt-1">Bespoke Design</p>
            </div>
            <div className="p-4 bg-[#F5F2EC] border border-[#E8E2D5]">
              <span className="font-serif text-2xl text-[#C5A059]">150+</span>
              <p className="text-[10px] uppercase font-sans tracking-widest text-stone-600 mt-1">Completed Homes</p>
            </div>
            <div className="p-4 bg-[#F5F2EC] border border-[#E8E2D5] col-span-2 sm:col-span-1">
              <span className="font-serif text-2xl text-[#C5A059]">25+</span>
              <p className="text-[10px] uppercase font-sans tracking-widest text-stone-600 mt-1">Global Awards</p>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-stone-500 font-sans">Ready to embark on your spatial transformation?</span>
            <button
              onClick={() => {
                onClose();
                onBookConsultation();
              }}
              className="w-full sm:w-auto px-6 py-3 bg-[#1A1A1A] text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#C5A059] transition-colors"
            >
              Start Your Journey
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
