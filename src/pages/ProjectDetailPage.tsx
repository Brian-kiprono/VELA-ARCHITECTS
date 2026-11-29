import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Box, Compass, Maximize2 } from 'lucide-react';
import { useEditorialMotion } from '../animations/useEditorialMotion';
import { ArchitecturalSvgDrawing } from '../components/drawings/ArchitecturalSvgViewer';
import { LightboxModal } from '../components/galleries/LightboxModal';
import { ResilientImage } from '../components/ui/ResilientImage';
import { getProjectBySlug, PROJECTS } from '../data/projects';
import { useRouter } from '../utils/router';

interface ProjectDetailPageProps {
  slug: string;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ slug }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { navigate } = useRouter();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEditorialMotion(containerRef, [slug]);

  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = getProjectBySlug(slug);

  if (!project || projectIndex === -1) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-24 text-center space-y-6">
        <p className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">Archive Lookup</p>
        <h1 className="font-display text-4xl sm:text-5xl text-[#141413]">
          Architectural Monograph Not Found
        </h1>
        <p className="text-sm text-[#5C5953] max-w-md mx-auto">
          The requested commission identifier does not exist in the current VELA ARCHITECTS catalog.
        </p>
        <div>
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              navigate('/projects');
            }}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#141413] text-[#F6F4EF] hover:bg-[#1C3D6E] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Return to Portfolio
          </a>
        </div>
      </div>
    );
  }

  const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const related = project.relatedSlugs
    .map((s) => getProjectBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const isDarkVariant = project.editorialVariant === 'narrative';

  return (
    <div ref={containerRef} className="w-full">
      {/* 1. CINEMATIC COVER (LAYOUT ADAPTS BY EDITORIAL VARIANT) */}
      {project.editorialVariant === 'spatial' ? (
        <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-10 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div data-anim="hero-stagger" className="lg:col-span-5 flex flex-col justify-between py-2">
              <div className="space-y-4">
                <a
                  href="/projects"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/projects');
                  }}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#5C5953] hover:text-[#141413]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  All Projects
                </a>
                <p className="font-mono-tech text-xs text-[#5C5953]">
                  MONOGRAPH {project.index} · {project.status}
                </p>
                <h1 className="font-display text-[clamp(2.4rem,4.5vw,4rem)] leading-[1.03] font-normal text-[#141413]">
                  {project.title}
                </h1>
                <p className="text-base text-[#5C5953] leading-relaxed">{project.subtitle}</p>
              </div>
              <div className="pt-8 border-t border-[rgba(20,20,19,0.12)] grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[#5C5953] block">Location</span>
                  <span className="font-medium text-[#141413]">{project.location}</span>
                </div>
                <div>
                  <span className="text-[#5C5953] block">Year / Category</span>
                  <span className="font-medium text-[#141413] tabular-nums">
                    {project.year} · {project.category}
                  </span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 arch-media-frame aspect-[4/3] lg:aspect-auto lg:min-h-[540px]">
              <ResilientImage
                src={project.heroImage}
                alt={project.heroAlt}
                fallbackTitle={project.title}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      ) : (
        <section className="relative min-h-[72vh] w-full flex flex-col justify-end bg-[#141413] overflow-hidden">
          <div className="absolute inset-0">
            <ResilientImage
              src={project.heroImage}
              alt={project.heroAlt}
              fallbackTitle={project.title}
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141413]/90 via-[#141413]/40 to-[#141413]/20"
            />
          </div>
          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 pb-12 pt-24">
            <div data-anim="hero-stagger" className="max-w-4xl space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#D4C5A9]">
                <span>Monograph {project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{project.location}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
                <span aria-hidden="true">·</span>
                <span>{project.status}</span>
              </div>
              <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.02] font-normal text-[#F6F4EF]">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg text-[#EAE6DD]/90 max-w-2xl">
                {project.subtitle}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 2. OVERVIEW & TECHNICAL SPECIFICATIONS */}
      <section
        className={`py-16 lg:py-24 border-b ${
          isDarkVariant
            ? 'bg-[#141413] text-[#F6F4EF] border-white/10'
            : 'bg-[#F6F4EF] text-[#141413] border-[rgba(20,20,19,0.1)]'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div data-anim="reveal" className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <h2
                className={`text-xs font-medium tracking-[0.14em] ${
                  isDarkVariant ? 'text-[#D4C5A9]' : 'text-[#5C5953]'
                }`}
              >
                01. Architectural Overview
              </h2>
              <p className="font-display text-2xl sm:text-3xl leading-[1.25] font-normal">
                {project.overview}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
              <div className="space-y-2">
                <h3 className="text-sm font-semibold">Design Philosophy</h3>
                <p
                  className={`text-sm leading-relaxed ${
                    isDarkVariant ? 'text-[#B8B3A8]' : 'text-[#5C5953]'
                  }`}
                >
                  {project.philosophy}
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-semibold">Concept Development</h3>
                <p
                  className={`text-sm leading-relaxed ${
                    isDarkVariant ? 'text-[#B8B3A8]' : 'text-[#5C5953]'
                  }`}
                >
                  {project.conceptDevelopment}
                </p>
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <h3 className="text-sm font-semibold">Spatial &amp; Interior Experience</h3>
              <p
                className={`text-sm leading-relaxed max-w-2xl ${
                  isDarkVariant ? 'text-[#B8B3A8]' : 'text-[#5C5953]'
                }`}
              >
                {project.interiorNarrative}
              </p>
            </div>
          </div>

          {/* Technical Ledger */}
          <aside data-anim="reveal" className="lg:col-span-5 space-y-8">
            <div
              className={`p-6 sm:p-8 border ${
                isDarkVariant
                  ? 'bg-[#1E1E1C] border-white/10'
                  : 'bg-[#FDFCF9] border-[rgba(20,20,19,0.12)]'
              }`}
            >
              <h2
                className={`text-xs font-medium tracking-[0.14em] mb-5 ${
                  isDarkVariant ? 'text-[#D4C5A9]' : 'text-[#5C5953]'
                }`}
              >
                Technical Specifications
              </h2>
              <dl className="divide-y divide-[rgba(128,125,118,0.2)] text-sm">
                {project.specifications.map((spec) => (
                  <div key={spec.label} className="py-3 flex items-baseline justify-between gap-4">
                    <dt className={isDarkVariant ? 'text-[#B8B3A8]' : 'text-[#5C5953]'}>
                      {spec.label}
                    </dt>
                    <dd className="font-mono-tech text-xs sm:text-sm text-right font-medium tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 pt-6 border-t border-[rgba(128,125,118,0.2)] flex flex-wrap gap-3">
                <a
                  href={`/exploration?model=${project.modelPresetId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/exploration?model=${project.modelPresetId}`);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#1C3D6E] text-[#F6F4EF] hover:bg-[#132A4D] transition-colors whitespace-nowrap"
                >
                  <Box className="w-4 h-4" aria-hidden="true" />
                  Inspect 3D Model
                </a>
                <a
                  href="/drawings"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/drawings');
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border transition-colors whitespace-nowrap ${
                    isDarkVariant
                      ? 'border-white/25 text-[#F6F4EF] hover:border-[#D4C5A9]'
                      : 'border-[rgba(20,20,19,0.25)] text-[#141413] hover:border-[#141413]'
                  }`}
                >
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  Open Technical Drawings
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. MATERIAL PALETTE */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-16 lg:py-20 border-b border-[rgba(20,20,19,0.1)]">
        <div data-anim="reveal" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
                02. Material Palette
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal text-[#141413]">
                Tectonic Surface Assemblies
              </h2>
            </div>
            <p className="text-xs text-[#5C5953]">
              Selected for weathering, acoustic absorption, and daylight reflectance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {project.materials.map((mat) => (
              <div
                key={mat.name}
                className="bg-[#FDFCF9] border border-[rgba(20,20,19,0.12)] p-5 space-y-4"
              >
                <div
                  className="h-20 w-full border border-[rgba(20,20,19,0.08)]"
                  style={{ backgroundColor: mat.swatchHex }}
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-[#141413]">{mat.name}</h3>
                  <p className="text-xs text-[#5C5953]">{mat.finish}</p>
                  <p className="font-mono-tech text-[11px] text-[#5C5953]/85 pt-1">{mat.origin}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ARCHITECTURAL & INTERIOR GALLERY (WITH LIGHTBOX) */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-16 lg:py-24 border-b border-[rgba(20,20,19,0.1)]">
        <div data-anim="reveal" className="space-y-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
                03. Photographic Plates
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal text-[#141413]">
                Spatial &amp; Interior Sequence
              </h2>
            </div>
            <span className="text-xs text-[#5C5953]">Click any plate to inspect fullscreen</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {project.gallery.map((plate, i) => (
              <figure
                key={plate.id}
                className={i === 0 ? 'md:col-span-8' : 'md:col-span-4'}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  className="group relative w-full text-left block arch-media-frame aspect-[16/10] cursor-zoom-in"
                  aria-label={`Open ${plate.caption} in fullscreen viewer`}
                >
                  <ResilientImage
                    src={plate.src}
                    alt={plate.alt}
                    fallbackTitle={plate.caption}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center justify-center w-9 h-9 bg-[#141413]/80 text-[#F6F4EF] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="mt-3 text-xs text-[#5C5953] flex items-center justify-between gap-3">
                  <span>{plate.caption}</span>
                  <span className="font-mono-tech">PLATE 0{i + 1}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VECTOR PLAN & SECTION PREVIEW */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-16 lg:py-24 border-b border-[rgba(20,20,19,0.1)]">
        <div data-anim="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
              04. Conceptual Orthographics
            </p>
            <h2 className="font-display text-3xl font-normal text-[#141413]">
              Plans, Sections &amp; Elevations
            </h2>
            <p className="text-sm text-[#5C5953] leading-relaxed">
              Examine illustrative floor plans, longitudinal structural sections, and exploded
              axonometrics in our dedicated vector drawing viewer with layer controls and SVG export.
            </p>
            <div className="pt-2">
              <a
                href="/drawings"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/drawings');
                }}
                className="editorial-link text-sm font-medium text-[#1C3D6E]"
              >
                Open Interactive Drawing Viewer
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="border border-[rgba(20,20,19,0.12)] bg-[#FDFCF9] p-3">
              <div className="aspect-[16/10]">
                <ArchitecturalSvgDrawing
                  type="Floor Plan"
                  layers={{ grid: true, dimensions: true, structure: true, circulation: true }}
                />
              </div>
              <p className="mt-2 font-mono-tech text-[11px] text-[#5C5953]">
                SHEET A-101 · CONCEPTUAL FLOOR PLAN
              </p>
            </div>
            <div className="border border-[rgba(20,20,19,0.12)] bg-[#FDFCF9] p-3">
              <div className="aspect-[16/10]">
                <ArchitecturalSvgDrawing
                  type="Longitudinal Section"
                  layers={{ grid: true, dimensions: false, structure: true, circulation: true }}
                />
              </div>
              <p className="mt-2 font-mono-tech text-[11px] text-[#5C5953]">
                SHEET A-301 · CONCEPTUAL SECTION A-A
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. RELATED COMMISSIONS & PREV/NEXT NAVIGATION */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        {related.length > 0 && (
          <div className="mb-16">
            <h2 className="text-xs font-medium tracking-[0.14em] text-[#5C5953] mb-8">
              Related Monographs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {related.map((rel) => (
                <a
                  key={rel.slug}
                  href={`/projects/${rel.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${rel.slug}`);
                  }}
                  className="arch-card group block"
                >
                  <div className="arch-media-frame aspect-[16/10]">
                    <ResilientImage
                      src={rel.heroImage}
                      alt={rel.heroAlt}
                      fallbackTitle={rel.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#5C5953]">
                        {rel.location} · {rel.category}
                      </p>
                      <h3 className="font-display text-2xl text-[#141413] group-hover:text-[#1C3D6E] transition-colors">
                        {rel.title}
                      </h3>
                    </div>
                    <span className="font-mono-tech text-xs text-[#5C5953]">{rel.index}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        <nav
          aria-label="Previous and Next Project"
          className="pt-10 border-t border-[rgba(20,20,19,0.12)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6"
        >
          <a
            href={`/projects/${prevProject.slug}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(`/projects/${prevProject.slug}`);
            }}
            className="group flex items-center gap-4"
          >
            <ArrowLeft
              className="w-5 h-5 text-[#5C5953] group-hover:text-[#1C3D6E] transition-colors"
              aria-hidden="true"
            />
            <div>
              <span className="text-xs text-[#5C5953] block">Previous Monograph</span>
              <span className="font-display text-xl text-[#141413] group-hover:text-[#1C3D6E]">
                {prevProject.title}
              </span>
            </div>
          </a>

          <a
            href={`/projects/${nextProject.slug}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(`/projects/${nextProject.slug}`);
            }}
            className="group flex items-center justify-end gap-4 text-right"
          >
            <div>
              <span className="text-xs text-[#5C5953] block">Next Monograph</span>
              <span className="font-display text-xl text-[#141413] group-hover:text-[#1C3D6E]">
                {nextProject.title}
              </span>
            </div>
            <ArrowRight
              className="w-5 h-5 text-[#5C5953] group-hover:text-[#1C3D6E] transition-colors"
              aria-hidden="true"
            />
          </a>
        </nav>
      </section>

      <LightboxModal
        plates={project.gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </div>
  );
};
