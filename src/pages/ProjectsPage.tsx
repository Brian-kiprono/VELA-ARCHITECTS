import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useEditorialMotion } from '../animations/useEditorialMotion';
import { ResilientImage } from '../components/ui/ResilientImage';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '../data/projects';
import { useRouter } from '../utils/router';
import { sanitizeTextInput } from '../utils/security';

export const ProjectsPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { navigate } = useRouter();
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEditorialMotion(containerRef);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === 'All' ||
        project.category === activeCategory ||
        project.disciplines.includes(activeCategory);
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.location.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const resetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <div ref={containerRef} className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-14 lg:py-20">
      {/* Editorial Header */}
      <header data-anim="hero-stagger" className="max-w-3xl space-y-4 pb-12 border-b border-[rgba(20,20,19,0.12)]">
        <p className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
          Portfolio Archive
        </p>
        <h1 className="font-display text-[clamp(2.4rem,5vw,4.25rem)] leading-[1.04] font-normal text-[#141413]">
          Selected Architectural Monographs
        </h1>
        <p className="text-base text-[#5C5953] leading-relaxed max-w-2xl">
          Conceptual studies and architectural commissions exploring fluid shell geometry, acoustic
          interiors, and climate-responsive landscapes.
        </p>
      </header>

      {/* Filter & Search Bar */}
      <div className="py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[rgba(20,20,19,0.1)]">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const selected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={selected}
                className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selected
                    ? 'bg-[#141413] text-[#F6F4EF]'
                    : 'bg-[#EAE6DD] text-[#141413] hover:bg-[#DDD7CA]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <label htmlFor="project-search" className="sr-only">
            Search projects by title or city
          </label>
          <Search
            className="w-4 h-4 text-[#5C5953] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="project-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(sanitizeTextInput(e.target.value, 80))}
            placeholder="Search title or location..."
            className="w-full h-10 pl-10 pr-9 bg-[#FDFCF9] border border-[rgba(20,20,19,0.16)] text-sm text-[#141413] placeholder:text-[#5C5953]/70"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5C5953] hover:text-[#141413] p-1"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="pt-6 pb-8 flex items-center justify-between text-xs text-[#5C5953]">
        <span className="tabular-nums">
          Showing {filteredProjects.length} of {PROJECTS.length} architectural studies
        </span>
        {(activeCategory !== 'All' || searchQuery) && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-[#1C3D6E] hover:underline font-medium"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* Editorial Grid or Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="py-20 px-6 text-center bg-[#EAE6DD]/60 border border-[rgba(20,20,19,0.1)]">
          <h2 className="font-display text-3xl text-[#141413]">No matching studies found</h2>
          <p className="mt-2 text-sm text-[#5C5953] max-w-md mx-auto">
            No commissions match the selected category and search filter. Adjust your criteria or
            return to the full archive.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex items-center px-5 py-2.5 text-sm font-medium bg-[#141413] text-[#F6F4EF] hover:bg-[#1C3D6E] transition-colors"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-16">
          {filteredProjects.map((project, idx) => {
            // Alternating editorial column spans (7/5 then 5/7) for asymmetric rhythm
            const pattern = idx % 4;
            const colSpan =
              pattern === 0 || pattern === 3 ? 'md:col-span-7' : 'md:col-span-5';
            const aspect = pattern === 0 || pattern === 3 ? 'aspect-[16/10]' : 'aspect-[4/3]';

            return (
              <article key={project.slug} className={`arch-card group ${colSpan}`}>
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${project.slug}`);
                  }}
                  className="block"
                >
                  <div className={`arch-media-frame w-full ${aspect}`}>
                    <ResilientImage
                      src={project.heroImage}
                      alt={project.heroAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[rgba(20,20,19,0.12)] pb-3.5">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5953]">
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#141413] group-hover:text-[#1C3D6E] transition-colors">
                        {project.title}
                      </h2>
                    </div>
                    <span className="font-mono-tech text-sm text-[#5C5953] shrink-0">
                      {project.index}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C5953]">
                    {project.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#1C3D6E]">
                    Open Monograph
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </a>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
