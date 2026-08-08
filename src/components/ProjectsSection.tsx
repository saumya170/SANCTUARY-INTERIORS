import React, { useState, useMemo } from 'react';
import { ArrowUpRight, Search, SlidersHorizontal } from 'lucide-react';
import { PROJECTS } from '../data/studioData';
import { Project, ProjectCategory } from '../types';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: ProjectCategory[] = [
    'All',
    'Residential',
    'Villas',
    'Apartments',
    'Commercial',
    'Hospitality',
  ];

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;

      const matchesSearch =
        searchQuery.trim() === '' ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.style.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.summary.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="projects" className="py-24 md:py-32 bg-[#F9F8F6] text-[#1A1A1A] relative border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-[#1A1A1A]/10 pb-8">
          <div>
            <div className="inline-flex items-center space-x-2 text-[10px] font-sans uppercase tracking-[0.4em] text-[#C5A27D] font-bold mb-3">
              <span className="w-8 h-[1px] bg-[#C5A27D]" />
              <span>PORTFOLIO</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] italic">
              Selected Work
            </h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans text-[#1A1A1A]/70 text-sm max-w-md font-light leading-relaxed">
            A collection of spaces shaped by material, light, proportion, and purpose.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 mb-12">
          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-all whitespace-nowrap rounded-none ${
                  selectedCategory === cat
                    ? 'bg-[#1A1A1A] text-white'
                    : 'bg-white text-[#1A1A1A]/70 border border-[#1A1A1A]/10 hover:border-[#C5A27D] hover:text-[#1A1A1A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search style, location, or name..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#1A1A1A]/10 text-xs font-sans placeholder-[#1A1A1A]/40 text-[#1A1A1A] focus:outline-none focus:border-[#C5A27D] transition-colors"
            />
          </div>
        </div>

        {/* Portfolio Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 bg-white border border-[#1A1A1A]/10 my-8 p-6">
            <p className="font-serif text-xl text-[#1A1A1A]/70 mb-2 italic">No spaces found matching your search.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="text-[10px] font-bold text-[#C5A27D] underline uppercase tracking-[0.2em]"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => {
              // Asymmetric tall card effect for every 4th project
              const isFeatureCard = idx % 4 === 0;

              return (
                <div
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  className={`group cursor-pointer flex flex-col bg-white border border-[#1A1A1A]/10 overflow-hidden transition-all duration-500 hover:shadow-xl hover:border-[#C5A27D] ${
                    isFeatureCard ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                  }`}
                >
                  {/* Image Container */}
                  <div
                    className={`relative overflow-hidden bg-[#1A1A1A] ${
                      isFeatureCard ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />

                    {/* Category & Style Badges */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-[#1A1A1A]/90 text-[9px] font-bold uppercase tracking-[0.2em] text-[#C5A27D]">
                        {project.category}
                      </span>
                      <span className="px-3 py-1 bg-white/90 text-[9px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A]">
                        {project.location}
                      </span>
                    </div>

                    {/* Arrow Overlay */}
                    <div className="absolute bottom-4 right-4 w-10 h-10 rounded-none bg-[#1A1A1A] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <ArrowUpRight className="w-5 h-5 text-[#C5A27D]" />
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                    <div>
                      <div className="flex items-center justify-between text-[10px] text-[#1A1A1A]/60 mb-2 font-sans uppercase tracking-[0.15em] font-medium">
                        <span>{project.style}</span>
                        <span>{project.area}</span>
                      </div>
                      <h3 className="font-serif text-2xl font-normal text-[#1A1A1A] group-hover:text-[#C5A27D] transition-colors italic">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-[#1A1A1A]/70 font-sans text-xs sm:text-sm font-light leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A27D]">
                      <span>View Case Study</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
