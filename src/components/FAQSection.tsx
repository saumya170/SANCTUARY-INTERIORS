import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Plus, Minus } from 'lucide-react';
import { FAQS } from '../data/studioData';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 md:py-32 bg-[#FAF8F5] text-[#1A1A1A] relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center justify-center space-x-2 text-[11px] font-sans uppercase tracking-[0.25em] text-[#C5A059]">
            <span className="w-8 h-[1px] bg-[#C5A059]" />
            <span>FREQUENTLY ASKED</span>
            <span className="w-8 h-[1px] bg-[#C5A059]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A]">
            Questions & Insights
          </h2>
          <p className="font-sans text-stone-600 text-sm font-light max-w-lg mx-auto">
            Everything you need to know about working with Sanctuary Interiors, project timelines, and our turnkey methodology.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white border border-[#E8E2D5] transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between space-x-4 focus:outline-none focus:bg-[#F5F2EC]"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg md:text-xl text-[#1A1A1A] font-normal">
                    {faq.question}
                  </span>
                  <div className="p-1 rounded-full bg-[#F5F2EC] text-[#1A1A1A] transition-transform duration-300">
                    {isOpen ? <Minus className="w-4 h-4 text-[#C5A059]" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 font-sans text-stone-600 text-sm font-light leading-relaxed border-t border-[#E8E2D5]/50 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Additional help footer */}
        <div className="mt-12 text-center p-6 bg-[#F5F2EC] border border-[#E8E2D5]">
          <p className="text-xs font-sans text-stone-600">
            Have a specific architectural query for a custom plot or penthouse?{' '}
            <a
              href="#contact"
              className="text-[#C5A059] font-medium underline underline-offset-4 hover:text-[#1A1A1A] transition-colors"
            >
              Consult with our principal team directly →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};
