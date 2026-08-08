import React, { useState } from 'react';
import { ArrowRight, CheckCircle, X } from 'lucide-react';
import { SERVICES } from '../data/studioData';
import { Service } from '../types';

interface ServicesSectionProps {
  onSelectServiceForConsultation: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForConsultation,
}) => {
  const [activeService, setActiveService] = useState<Service>(SERVICES[0]);
  const [detailedModalService, setDetailedModalService] = useState<Service | null>(null);

  return (
    <section id="services" className="py-24 md:py-32 bg-[#F9F8F6] text-[#1A1A1A] relative border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#1A1A1A]/10 pb-8">
          <div>
            <div className="inline-flex items-center space-x-2 text-[10px] font-sans uppercase tracking-[0.4em] text-[#C5A27D] font-bold mb-3">
              <span className="w-8 h-[1px] bg-[#C5A27D]" />
              <span>OUR EXPERTISE</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] italic">
              Comprehensive Design Solutions
            </h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans text-[#1A1A1A]/70 text-sm max-w-md font-light leading-relaxed">
            Tailored architecture, spatial re-engineering, and turnkey interiors from initial concept sketch to white-glove handover.
          </p>
        </div>

        {/* Interactive Services Grid & Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Numbered Interactive List */}
          <div className="lg:col-span-7 space-y-2">
            {SERVICES.map((service) => {
              const isSelected = activeService.id === service.id;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveService(service)}
                  onClick={() => setActiveService(service)}
                  className={`group cursor-pointer p-6 md:p-8 transition-all duration-300 border-b border-[#1A1A1A]/10 ${
                    isSelected
                      ? 'bg-white shadow-xs border-l-4 border-l-[#C5A27D] translate-x-1'
                      : 'hover:bg-white/60'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-baseline space-x-6">
                      <span
                        className={`font-serif text-2xl md:text-3xl transition-colors duration-300 ${
                          isSelected ? 'text-[#C5A27D] font-bold' : 'text-stone-300'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <h3
                          className={`font-serif text-xl md:text-2xl transition-colors duration-300 ${
                            isSelected ? 'text-[#1A1A1A] font-semibold' : 'text-[#1A1A1A]/80'
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p className="mt-2 font-sans text-[#1A1A1A]/70 text-sm font-light leading-relaxed max-w-lg">
                          {service.shortDesc}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setDetailedModalService(service);
                      }}
                      className={`inline-flex items-center space-x-1 text-[10px] font-bold uppercase tracking-[0.2em] transition-opacity duration-300 ${
                        isSelected ? 'opacity-100 text-[#C5A27D]' : 'opacity-0 group-hover:opacity-100 text-[#1A1A1A]/60'
                      }`}
                    >
                      <span className="hidden sm:inline">Explore Service</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Dynamic Image Preview Panel */}
          <div className="lg:col-span-5 sticky top-28 hidden lg:block">
            <div className="relative aspect-[4/5] overflow-hidden border border-[#1A1A1A]/10 shadow-2xl rounded-none group bg-[#1A1A1A]">
              <img
                key={activeService.id}
                src={activeService.image}
                alt={activeService.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-700 animate-fade-in"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/40 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-8 text-white space-y-3">
                <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#C5A27D] font-bold">
                  Service {activeService.number}
                </span>
                <h4 className="font-serif text-2xl font-normal text-white italic">{activeService.title}</h4>
                <p className="text-xs font-sans text-stone-300 font-light leading-relaxed line-clamp-3 opacity-80">
                  {activeService.fullDesc}
                </p>

                <button
                  onClick={() => setDetailedModalService(activeService)}
                  className="pt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A27D] hover:text-white flex items-center space-x-2 transition-colors"
                >
                  <span>View Full Deliverables & Scope</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      {detailedModalService && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in">
          <div className="bg-[#FAF8F5] text-[#1A1A1A] max-w-3xl w-full p-6 sm:p-10 relative my-8 border border-[#E8E2D5] shadow-2xl">
            <button
              onClick={() => setDetailedModalService(null)}
              className="absolute top-6 right-6 p-2 text-stone-500 hover:text-black transition-colors"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center space-x-3 text-[#C5A059] text-xs font-sans uppercase tracking-widest mb-2">
              <span>Service {detailedModalService.number}</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1A1A] mb-4">
              {detailedModalService.title}
            </h3>

            <p className="font-sans text-stone-600 text-sm sm:text-base leading-relaxed mb-8">
              {detailedModalService.fullDesc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="bg-[#F5F2EC] p-5 border border-[#E8E2D5]">
                <h4 className="font-serif text-lg text-[#1A1A1A] mb-3 font-medium">Key Highlights</h4>
                <ul className="space-y-2 text-xs font-sans text-stone-700">
                  {detailedModalService.keyHighlights.map((item, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <CheckCircle className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F5F2EC] p-5 border border-[#E8E2D5]">
                <h4 className="font-serif text-lg text-[#1A1A1A] mb-3 font-medium">Deliverables</h4>
                <ul className="space-y-2 text-xs font-sans text-stone-700">
                  {detailedModalService.deliverables.map((item, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <CheckCircle className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#E8E2D5]">
              <span className="text-xs text-stone-500">Ready to discuss your spatial needs?</span>
              <button
                onClick={() => {
                  const serviceName = detailedModalService.title;
                  setDetailedModalService(null);
                  onSelectServiceForConsultation(serviceName);
                }}
                className="w-full sm:w-auto px-6 py-3 bg-[#1A1A1A] text-white text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#C5A059] transition-colors"
              >
                Inquire About This Service
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
