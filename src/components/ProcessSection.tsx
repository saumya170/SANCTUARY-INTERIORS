import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/studioData';
import { CheckCircle2, ChevronRight } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = PROCESS_STEPS[activeStepIndex];

  return (
    <section id="process" className="py-24 md:py-32 bg-[#FAF8F5] text-[#1A1A1A] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#E8E2D5] pb-8">
          <div>
            <div className="inline-flex items-center space-x-2 text-[11px] font-sans uppercase tracking-[0.25em] text-[#C5A059] mb-3">
              <span className="w-8 h-[1px] bg-[#C5A059]" />
              <span>METHODOLOGY</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A]">
              Our Process
            </h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans text-stone-600 text-sm max-w-md font-light">
            A disciplined 5-stage architectural workflow designed for flawless precision and complete transparency.
          </p>
        </div>

        {/* Desktop Horizontal Timeline Header Bar */}
        <div className="hidden lg:grid grid-cols-5 gap-4 mb-12 border-b border-[#E8E2D5] pb-6">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStepIndex === idx;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStepIndex(idx)}
                className={`flex flex-col text-left p-4 transition-all duration-300 relative ${
                  isActive
                    ? 'bg-white shadow-md border-t-2 border-t-[#C5A059]'
                    : 'hover:bg-white/50 text-stone-500'
                }`}
              >
                <span
                  className={`font-serif text-xl mb-1 ${
                    isActive ? 'text-[#C5A059] font-medium' : 'text-stone-400'
                  }`}
                >
                  {step.number}
                </span>
                <span
                  className={`font-serif text-lg font-normal ${
                    isActive ? 'text-[#1A1A1A]' : 'text-stone-600'
                  }`}
                >
                  {step.title}
                </span>
                <span className="text-[10px] font-sans uppercase tracking-widest text-stone-400 mt-1 line-clamp-1">
                  {step.tagline}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Step Detailed Content Box (Desktop & Mobile) */}
        <div className="bg-white p-8 md:p-12 border border-[#E8E2D5] shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-4 border-b lg:border-b-0 lg:border-r border-[#E8E2D5] pb-6 lg:pb-0 lg:pr-8">
            <span className="font-serif text-5xl md:text-6xl text-[#C5A059] font-light">
              {activeStep.number}
            </span>
            <h3 className="font-serif text-3xl md:text-4xl text-[#1A1A1A] font-normal">
              {activeStep.title}
            </h3>
            <p className="text-xs uppercase font-sans tracking-widest text-[#C5A059] font-medium">
              {activeStep.tagline}
            </p>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <p className="font-sans text-stone-600 text-base md:text-lg font-light leading-relaxed">
              {activeStep.description}
            </p>

            <div className="pt-4 border-t border-[#E8E2D5]">
              <h4 className="font-serif text-lg text-[#1A1A1A] mb-3">Stage Deliverables</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeStep.deliverables.map((deliv, i) => (
                  <div key={i} className="flex items-center space-x-2 text-xs font-sans text-stone-700 bg-[#FAF8F5] p-3 border border-[#E8E2D5]">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                    <span>{deliv}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Vertical Timeline Selector */}
        <div className="lg:hidden mt-8 grid grid-cols-5 gap-2">
          {PROCESS_STEPS.map((step, idx) => (
            <button
              key={step.number}
              onClick={() => setActiveStepIndex(idx)}
              className={`py-3 text-center text-xs font-serif ${
                activeStepIndex === idx
                  ? 'bg-[#1A1A1A] text-white font-medium'
                  : 'bg-[#F5F2EC] text-stone-600'
              }`}
            >
              {step.number}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
