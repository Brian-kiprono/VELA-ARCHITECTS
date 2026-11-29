import React, { useRef } from 'react';
import { ArrowDown, ArrowRight, Box, Compass } from 'lucide-react';
import { useEditorialMotion } from '../animations/useEditorialMotion';
import { ResilientImage } from '../components/ui/ResilientImage';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { STUDIO_DATA } from '../data/studio';
import { useRouter } from '../utils/router';

export const HomePage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { navigate } = useRouter();
  useEditorialMotion(containerRef);

  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <div ref={containerRef} className="w-full">
      {/* 1. CINEMATIC ARCHITECTURAL HERO */}
      <section className="relative min-h-[calc(100vh-4rem)] w-full flex flex-col justify-end overflow-hidden bg-[#141413]">
        <div className="absolute inset-0">
          <ResilientImage
            src="/src/assets/images/hero_pavilion_1795952624779.jpg"
            alt="Solis Cultural Pavilion cantilevered white concrete ribbons over a tranquil reflecting basin at dusk"
            fallbackTitle="Solis Cultural Pavilion"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#141413]/88 via-[#141413]/35 to-[#141413]/20"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 pb-12 sm:pb-16 pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p
                data-anim="hero-stagger"
                className="text-xs sm:text-sm tracking-[0.12em] text-[#D4C5A9]"
              >
                Zurich · Kyoto · London
              </p>
              <h1
                data-anim="hero-stagger"
                className="font-display text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.98] font-normal text-[#F6F4EF] tracking-[-0.02em]"
              >
                Architecture as Continuous Fluidity
              </h1>
            </div>

            <div
              data-anim="hero-stagger"
              className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-6"
            >
              <p className="text-sm sm:text-base text-[#EAE6DD]/90 max-w-sm lg:text-right leading-relaxed">
                Sculptural civic pavilions, serene acoustic interiors, and parametric structures
                shaped by light and structural force.
              </p>
              <div className="flex items-center gap-6">
                <a
                  href="/projects"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/projects');
                  }}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium bg-[#F6F4EF] text-[#141413] hover:bg-[#D4C5A9] transition-colors duration-200 whitespace-nowrap"
                >
                  Explore Selected Works
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#featured-works"
                  aria-label="Scroll to Featured Works"
                  className="inline-flex items-center justify-center w-11 h-11 border border-white/25 text-[#F6F4EF] hover:border-[#D4C5A9] transition-colors"
                >
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STUDIO MANIFESTO */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-20 lg:py-28 border-b border-[rgba(20,20,19,0.1)]">
        <div data-anim="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-3">
            <h2 className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
              01. Studio Philosophy
            </h2>
          </div>
          <div className="lg:col-span-9 space-y-8">
            <p className="font-display text-[clamp(1.85rem,3.4vw,3.15rem)] leading-[1.15] text-[#141413] max-w-4xl">
              {STUDIO_DATA.manifestoLead}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-4">
              <p className="md:col-span-7 text-base leading-relaxed text-[#5C5953]">
                {STUDIO_DATA.manifestoBody}
              </p>
              <div className="md:col-span-5 flex md:justify-end">
                <a
                  href="/studio"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/studio');
                  }}
                  className="editorial-link text-sm font-medium text-[#1C3D6E]"
                >
                  Read Practice Monograph
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Benchmarks Strip directly adjacent to manifesto */}
        <div
          data-anim="reveal"
          className="mt-16 pt-10 border-t border-[rgba(20,20,19,0.1)] grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {STUDIO_DATA.benchmarks.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <p className="font-display text-3xl sm:text-4xl font-normal text-[#141413] tabular-nums">
                {item.metric}
              </p>
              <p className="text-sm font-medium text-[#141413]">{item.label}</p>
              <p className="text-xs text-[#5C5953]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PROJECTS (ASYMMETRIC EDITORIAL COMPOSITIONS) */}
      <section
        id="featured-works"
        className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-20 lg:py-28"
      >
        <div
          data-anim="reveal"
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
              02. Selected Commissions
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-normal text-[#141413]">
              Built &amp; Conceptual Works
            </h2>
          </div>
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              navigate('/projects');
            }}
            className="editorial-link text-sm font-medium text-[#141413] whitespace-nowrap"
          >
            View Complete Archive ({PROJECTS.length})
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Editorial Asymmetric Layout: Row 1 (7/5 Split) + Row 2 (5/7 Split) */}
        <div className="space-y-20 lg:space-y-28">
          {/* Pair 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {featured.slice(0, 2).map((project, idx) => (
              <article
                key={project.slug}
                data-anim="reveal"
                className={`arch-card group ${idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5 lg:mt-16'}`}
              >
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${project.slug}`);
                  }}
                  className="block"
                >
                  <div
                    className={`arch-media-frame w-full ${
                      idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ResilientImage
                      src={project.heroImage}
                      alt={project.heroAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[rgba(20,20,19,0.12)] pb-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5953]">
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#141413] group-hover:text-[#1C3D6E] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <span className="font-mono-tech text-sm text-[#5C5953] shrink-0">
                      {project.index}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C5953] max-w-xl">
                    {project.summary}
                  </p>
                </a>
              </article>
            ))}
          </div>

          {/* Pair 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {featured.slice(2, 4).map((project, idx) => (
              <article
                key={project.slug}
                data-anim="reveal"
                className={`arch-card group ${idx === 0 ? 'lg:col-span-5' : 'lg:col-span-7'}`}
              >
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${project.slug}`);
                  }}
                  className="block"
                >
                  <div
                    className={`arch-media-frame w-full ${
                      idx === 0 ? 'aspect-[4/3]' : 'aspect-[16/10]'
                    }`}
                  >
                    <ResilientImage
                      src={project.heroImage}
                      alt={project.heroAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[rgba(20,20,19,0.12)] pb-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5953]">
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#141413] group-hover:text-[#1C3D6E] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <span className="font-mono-tech text-sm text-[#5C5953] shrink-0">
                      {project.index}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C5953] max-w-xl">
                    {project.summary}
                  </p>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 3D & TECHNICAL DOCUMENTATION SPOTLIGHT */}
      <section className="bg-[#141413] text-[#F6F4EF] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div data-anim="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium tracking-[0.14em] text-[#D4C5A9]">
                03. Spatial &amp; Tectonic Inspection
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-normal leading-[1.08] text-[#F6F4EF]">
                Explore Massing, Shells &amp; Technical Drawings
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#B8B3A8] max-w-xl">
                Inspect our procedural architectural studies directly in real-time WebGL with
                exploded structural layers, floor isolation, and lighting studies—or examine
                scalable vector plans and longitudinal sections.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="/exploration"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/exploration');
                  }}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium bg-[#F6F4EF] text-[#141413] hover:bg-[#D4C5A9] transition-colors whitespace-nowrap"
                >
                  <Box className="w-4 h-4" aria-hidden="true" />
                  Launch 3D Studio
                </a>
                <a
                  href="/drawings"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/drawings');
                  }}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium border border-white/25 text-[#F6F4EF] hover:border-[#D4C5A9] hover:text-[#D4C5A9] transition-colors whitespace-nowrap"
                >
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  View Technical Drawings
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-white/15 bg-[#1E1E1C] p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5 text-xs font-mono-tech text-[#B8B3A8]">
                  <span>FIG. 01 — EXPLODED AXONOMETRIC STUDY</span>
                  <span>SOLIS PAVILION</span>
                </div>
                <svg
                  viewBox="0 0 600 320"
                  className="w-full h-auto"
                  aria-label="Architectural exploded shell tectonic diagram"
                >
                  <polygon
                    points="300,285 495,228 300,178 105,228"
                    fill="#262624"
                    stroke="#D4C5A9"
                    strokeOpacity="0.4"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M 140 165 C 210 128, 390 128, 460 165 C 390 202, 210 202, 140 165 Z"
                    fill="#1C3D6E"
                    fillOpacity="0.35"
                    stroke="#8EB0DB"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M 105 95 C 205 42, 395 36, 495 95 C 410 132, 195 138, 105 95 Z"
                    fill="#F6F4EF"
                    fillOpacity="0.1"
                    stroke="#F6F4EF"
                    strokeWidth="1.6"
                  />
                  <g stroke="#D4C5A9" strokeOpacity="0.4" strokeDasharray="4 4">
                    <line x1="105" y1="95" x2="105" y2="228" />
                    <line x1="300" y1="45" x2="300" y2="285" />
                    <line x1="495" y1="95" x2="495" y2="228" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SELECTED EXPERTISE */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-20 lg:py-28 border-b border-[rgba(20,20,19,0.1)]">
        <div data-anim="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
              04. Disciplines
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#141413]">
              Integrated Practice Across Scale
            </h2>
            <p className="text-sm leading-relaxed text-[#5C5953]">
              From masterplanning cultural precincts to tuning chamber acoustics and fabricating
              custom millwork.
            </p>
            <div className="pt-2">
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/services');
                }}
                className="editorial-link text-sm font-medium text-[#1C3D6E]"
              >
                Explore All Disciplines
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[rgba(20,20,19,0.1)]">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`/services#${service.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/services');
                }}
                className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 py-5 transition-colors hover:bg-[#EAE6DD]/45 px-3 -mx-3"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono-tech text-xs text-[#5C5953]">{service.index}</span>
                  <h3 className="font-display text-2xl font-normal text-[#141413] group-hover:text-[#1C3D6E] transition-colors">
                    {service.title}
                  </h3>
                </div>
                <p className="text-sm text-[#5C5953] sm:max-w-sm sm:text-right">
                  {service.summary}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLOSING COMMISSION INVITATION */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div
          data-anim="reveal"
          className="bg-[#EAE6DD] px-6 sm:px-12 lg:px-16 py-14 lg:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
              05. Commissions &amp; Collaborations
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-normal text-[#141413] leading-[1.08]">
              Begin an Architectural Dialogue
            </h2>
            <p className="text-sm sm:text-base text-[#5C5953] leading-relaxed">
              We partner with cultural institutions, visionary residential patrons, and civic bodies
              across Europe, Asia, and the Middle East.
            </p>
          </div>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              navigate('/contact');
            }}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#141413] text-[#F6F4EF] hover:bg-[#1C3D6E] transition-colors whitespace-nowrap shrink-0"
          >
            Submit Project Enquiry
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
};
