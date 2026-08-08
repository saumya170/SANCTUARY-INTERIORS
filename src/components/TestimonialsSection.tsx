import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/studioData';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const activeTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section className="py-24 md:py-32 bg-[#FAF8F5] text-[#1A1A1A] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center justify-center space-x-2 text-[11px] font-sans uppercase tracking-[0.25em] text-[#C5A059]">
            <span className="w-8 h-[1px] bg-[#C5A059]" />
            <span>CLIENT REVIEWS</span>
            <span className="w-8 h-[1px] bg-[#C5A059]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A]">
            Words From Our Clients
          </h2>
        </div>

        {/* Testimonial Card Slider */}
        <div className="bg-white p-8 md:p-16 border border-[#E8E2D5] shadow-xl relative">
          <Quote className="w-12 h-12 text-[#C5A059]/30 mb-6" />

          <blockquote className="font-serif text-xl sm:text-2xl md:text-3xl font-light leading-relaxed text-[#1A1A1A] mb-8 italic">
            "{activeTestimonial.quote}"
          </blockquote>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-[#E8E2D5] pt-6 gap-4">
            <div className="flex items-center space-x-4">
              {activeTestimonial.image && (
                <img
                  src={activeTestimonial.image}
                  alt={activeTestimonial.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-[#C5A059]"
                />
              )}
              <div>
                <p className="font-serif text-xl font-medium text-[#1A1A1A]">
                  {activeTestimonial.name}
                </p>
                <p className="text-xs font-sans text-stone-500 uppercase tracking-widest">
                  {activeTestimonial.location} • {activeTestimonial.projectType}
                </p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePrev}
                aria-label="Previous Testimonial"
                className="p-3 bg-[#F5F2EC] hover:bg-[#1A1A1A] hover:text-white transition-colors border border-[#E8E2D5]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-xs font-sans text-stone-400 px-2 font-mono">
                0{currentIndex + 1} / 0{TESTIMONIALS.length}
              </span>
              <button
                onClick={handleNext}
                aria-label="Next Testimonial"
                className="p-3 bg-[#F5F2EC] hover:bg-[#1A1A1A] hover:text-white transition-colors border border-[#E8E2D5]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
