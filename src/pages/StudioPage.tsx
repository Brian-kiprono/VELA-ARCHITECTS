import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useEditorialMotion } from '../animations/useEditorialMotion';
import { ResilientImage } from '../components/ui/ResilientImage';
import { BRAND_CONFIG } from '../config/brand';
import { STUDIO_DATA } from '../data/studio';
import { useRouter } from '../utils/router';

export const StudioPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { navigate } = useRouter();
  useEditorialMotion(containerRef);

  return (
    <div ref={containerRef} className="w-full">
      {/* Editorial Intro */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-14 lg:py-24 border-b border-[rgba(20,20,19,0.12)]">
        <div data-anim="hero-stagger" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
              Practice &amp; Philosophy
            </p>
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.4rem)] leading-[1.03] font-normal text-[#141413]">
              Sculptural Form Grounded in Material Rigor
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#5C5953] leading-relaxed">
              {STUDIO_DATA.manifestoBody}
            </p>
          </div>
        </div>

        <div className="mt-12 arch-media-frame aspect-[16/9] max-h-[640px]">
          <ResilientImage
            src="/src/assets/images/studio_atelier_workspace_1795952626136.jpg"
            alt="Architectural studio workspace displaying physical white shell models on a travertine table"
            fallbackTitle="VELA ARCHITECTS Atelier"
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Methodology */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-16 lg:py-24 border-b border-[rgba(20,20,19,0.1)]">
        <div data-anim="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
              01. Design Methodology
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#141413]">
              From Physical Plaster to Parametric Computation
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div className="space-y-2.5">
              <p className="font-mono-tech text-xs text-[#1C3D6E]">PHASE 01</p>
              <h3 className="font-display text-2xl text-[#141413]">Topography &amp; Light</h3>
              <p className="text-sm leading-relaxed text-[#5C5953]">
                Every commission opens with solar path modeling, wind-flow vectors, and site
                sectioning so the building envelope responds directly to climate before form is drawn.
              </p>
            </div>
            <div className="space-y-2.5">
              <p className="font-mono-tech text-xs text-[#1C3D6E]">PHASE 02</p>
              <h3 className="font-display text-2xl text-[#141413]">Shell Optimization</h3>
              <p className="text-sm leading-relaxed text-[#5C5953]">
                Curvature is tuned along compression trajectories rather than arbitrary ornament,
                reducing structural slab mass while expanding column-free civic spans.
              </p>
            </div>
            <div className="space-y-2.5">
              <p className="font-mono-tech text-xs text-[#1C3D6E]">PHASE 03</p>
              <h3 className="font-display text-2xl text-[#141413]">Tactile Materiality</h3>
              <p className="text-sm leading-relaxed text-[#5C5953]">
                We test mineral lime plasters, honed basalt, and steam-bent oak ribs at 1:1 mockup
                scale to calibrate acoustic decay and natural patina.
              </p>
            </div>
            <div className="space-y-2.5">
              <p className="font-mono-tech text-xs text-[#1C3D6E]">PHASE 04</p>
              <h3 className="font-display text-2xl text-[#141413]">Open Spatial Review</h3>
              <p className="text-sm leading-relaxed text-[#5C5953]">
                Interactive WebGL assemblies and vector section books allow clients and civic
                boards to verify spatial proportion throughout every milestone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Studio History */}
      <section className="bg-[#141413] text-[#F6F4EF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div data-anim="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-medium tracking-[0.14em] text-[#D4C5A9]">
                02. Practice Chronology
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-normal">
                Evolution of the Atelier
              </h2>
              <p className="text-xs text-[#B8B3A8] leading-relaxed">
                {BRAND_CONFIG.demoDisclaimer}
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/10">
              {STUDIO_DATA.history.map((item) => (
                <div
                  key={item.year}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                >
                  <span className="sm:col-span-3 font-mono-tech text-sm text-[#D4C5A9] tabular-nums">
                    {item.year}
                  </span>
                  <div className="sm:col-span-9 space-y-1.5">
                    <h3 className="font-display text-2xl font-normal text-[#F6F4EF]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#B8B3A8] leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership (3-in-a-row desktop grid) */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div data-anim="reveal" className="space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[rgba(20,20,19,0.12)] pb-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
                03. Practice Leadership
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-[#141413]">
                Directors &amp; Studio Leads
              </h2>
            </div>
            <p className="text-xs text-[#5C5953]">
              Illustrative demonstration leadership profiles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STUDIO_DATA.team.map((member) => (
              <div
                key={member.name}
                className="bg-[#FDFCF9] border border-[rgba(20,20,19,0.12)] p-6 space-y-3"
              >
                <p className="text-xs text-[#5C5953]">
                  {member.studio} Studio · {member.role}
                </p>
                <h3 className="font-display text-2xl text-[#141413]">{member.name}</h3>
                <p className="text-sm text-[#5C5953] leading-relaxed">{member.focus}</p>
              </div>
            ))}
          </div>

          <div className="pt-6 flex justify-end">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="editorial-link text-sm font-medium text-[#1C3D6E]"
            >
              Connect with Our Studios
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
