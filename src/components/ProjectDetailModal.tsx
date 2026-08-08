import React, { useEffect } from 'react';
import { X, MapPin, Calendar, Maximize2, Layers, ArrowRight, Check } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onStartSimilarProject: (projectTitle: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onStartSimilarProject,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-0 md:p-6 overflow-y-auto animate-fade-in">
      <div className="bg-[#F9F8F6] text-[#1A1A1A] w-full max-w-6xl min-h-screen md:min-h-0 rounded-none shadow-2xl overflow-hidden relative my-0 md:my-8 border border-[#1A1A1A]/10">
        {/* Sticky Close Header Bar */}
        <div className="sticky top-0 z-30 bg-[#F9F8F6]/95 backdrop-blur-md px-6 py-4 border-b border-[#1A1A1A]/10 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-[#C5A27D] font-bold">
              Case Study — {project.category}
            </span>
            <span className="text-[#1A1A1A]/30">•</span>
            <span className="text-xs font-serif italic text-[#1A1A1A]/80">{project.title}</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5 rounded-none transition-colors flex items-center space-x-2 text-[10px] font-bold uppercase tracking-[0.2em]"
          >
            <span className="hidden sm:inline">Close</span>
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-12 space-y-12">
          {/* Project Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-[10px] font-sans uppercase tracking-[0.2em] text-[#1A1A1A]/60 font-medium">
              <span className="px-3 py-1 bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] font-bold">
                {project.style}
              </span>
              <span className="flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-[#C5A27D]" />
                <span>{project.location}</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-[#C5A27D]" />
                <span>{project.year}</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Maximize2 className="w-3.5 h-3.5 text-[#C5A27D]" />
                <span>{project.area}</span>
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[#1A1A1A] leading-tight italic">
              {project.title}
            </h1>
            <p className="font-sans text-[#1A1A1A]/70 text-base sm:text-lg font-light leading-relaxed max-w-3xl">
              {project.summary}
            </p>
          </div>

          {/* Full-width Hero Image */}
          <div className="relative aspect-[16/9] overflow-hidden rounded-none border border-[#1A1A1A]/10 bg-[#1A1A1A]">
            <img
              src={project.heroImage}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Specification Grid */}
          <div className="bg-white p-6 sm:p-8 border border-[#1A1A1A]/10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            <div>
              <p className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#1A1A1A]/50 font-bold">Area</p>
              <p className="font-serif text-lg text-[#1A1A1A] mt-1">{project.specs.area}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#1A1A1A]/50 font-bold">Location</p>
              <p className="font-serif text-lg text-[#1A1A1A] mt-1">{project.specs.location}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#1A1A1A]/50 font-bold">Year</p>
              <p className="font-serif text-lg text-[#1A1A1A] mt-1">{project.specs.year}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#1A1A1A]/50 font-bold">Style</p>
              <p className="font-serif text-lg text-[#1A1A1A] mt-1">{project.specs.style}</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#1A1A1A]/50 font-bold">Scope</p>
              <p className="font-serif text-lg text-[#1A1A1A] mt-1">{project.specs.scope}</p>
            </div>
          </div>

          {/* Narrative Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-3">
              <h3 className="font-serif text-2xl text-[#1A1A1A] italic border-b border-[#1A1A1A]/10 pb-2">
                Client Requirements
              </h3>
              <p className="font-sans text-[#1A1A1A]/70 text-sm leading-relaxed font-light">
                {project.clientRequirement}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-2xl text-[#1A1A1A] italic border-b border-[#1A1A1A]/10 pb-2">
                Design Challenge
              </h3>
              <p className="font-sans text-[#1A1A1A]/70 text-sm leading-relaxed font-light">
                {project.designChallenge}
              </p>
            </div>

            <div className="space-y-3 md:col-span-2">
              <h3 className="font-serif text-2xl text-[#1A1A1A] italic border-b border-[#1A1A1A]/10 pb-2">
                Spatial Concept & Strategy
              </h3>
              <p className="font-sans text-[#1A1A1A]/70 text-sm leading-relaxed font-light">
                {project.designConcept}
              </p>
            </div>
          </div>

          {/* Color Palette & Materials Board */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-8 border border-[#1A1A1A]/10">
            {/* Color Swatches */}
            <div>
              <h4 className="font-serif text-xl text-[#1A1A1A] mb-4 italic">Color Palette</h4>
              <div className="grid grid-cols-2 gap-3">
                {project.colorPalette.map((swatch, i) => (
                  <div key={i} className="flex items-center space-x-3 bg-[#F9F8F6] p-2.5 border border-[#1A1A1A]/10">
                    <span
                      className="w-8 h-8 rounded-full border border-[#1A1A1A]/20 shadow-xs"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div>
                      <p className="text-xs font-serif text-[#1A1A1A]">{swatch.name}</p>
                      <p className="text-[10px] font-sans text-[#1A1A1A]/50 font-mono">{swatch.hex}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Materials */}
            <div>
              <h4 className="font-serif text-xl text-[#1A1A1A] mb-4 italic">Key Materiality</h4>
              <ul className="space-y-2">
                {project.materials.map((mat, i) => (
                  <li key={i} className="flex items-center space-x-2 text-xs font-sans text-[#1A1A1A]/80">
                    <Check className="w-3.5 h-3.5 text-[#C5A27D]" />
                    <span>{mat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Lighting & Furniture Detail */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-white border border-[#1A1A1A]/10">
              <h4 className="font-serif text-xl text-[#1A1A1A] mb-2 italic">Lighting Strategy</h4>
              <p className="font-sans text-xs text-[#1A1A1A]/70 leading-relaxed font-light">
                {project.lightingStrategy}
              </p>
            </div>

            <div className="p-6 bg-white border border-[#1A1A1A]/10">
              <h4 className="font-serif text-xl text-[#1A1A1A] mb-2 italic">Furniture & Curation</h4>
              <p className="font-sans text-xs text-[#1A1A1A]/70 leading-relaxed font-light">
                {project.furnitureSelection}
              </p>
            </div>
          </div>

          {/* Editorial Image Gallery */}
          <div className="space-y-6">
            <h3 className="font-serif text-3xl text-[#1A1A1A] italic">Project Gallery</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.galleryImages.map((img, idx) => (
                <div
                  key={idx}
                  className={`relative overflow-hidden border border-[#1A1A1A]/10 bg-[#1A1A1A] group ${
                    img.isWide ? 'md:col-span-2 aspect-[16/9]' : 'col-span-1 aspect-[4/3]'
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.caption}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex items-end">
                    <p className="text-white text-xs font-sans font-light">{img.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Final Result & Action Banner */}
          <div className="bg-[#1A1A1A] text-white p-8 md:p-12 border border-[#C5A27D]/30 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A27D] font-sans font-bold">
                The Outcome
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-normal text-white italic">
                "{project.result}"
              </h3>
            </div>

            <button
              onClick={() => {
                onClose();
                onStartSimilarProject(project.title);
              }}
              className="px-8 py-4 bg-[#C5A27D] text-white text-[10px] font-bold uppercase tracking-[0.2em] whitespace-nowrap hover:bg-white hover:text-[#1A1A1A] transition-colors flex items-center space-x-2"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
