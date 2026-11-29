import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useEditorialMotion } from '../animations/useEditorialMotion';
import { ResilientImage } from '../components/ui/ResilientImage';
import { SERVICES } from '../data/services';
import { useRouter } from '../utils/router';

export const ServicesPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { navigate } = useRouter();
  useEditorialMotion(containerRef);

  return (
    <div ref={containerRef} className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-14 lg:py-20">
      <header
        data-anim="hero-stagger"
        className="max-w-3xl space-y-4 pb-12 border-b border-[rgba(20,20,19,0.12)]"
      >
        <p className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
          Architectural Capabilities
        </p>
        <h1 className="font-display text-[clamp(2.4rem,5vw,4.25rem)] leading-[1.04] font-normal text-[#141413]">
          Disciplines &amp; Services
        </h1>
        <p className="text-base text-[#5C5953] leading-relaxed">
          From initial civic feasibility and parametric shell optimization to bespoke interior
          architecture and real-time spatial prototyping.
        </p>
      </header>

      <div className="divide-y divide-[rgba(20,20,19,0.12)]">
        {SERVICES.map((service, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              data-anim="reveal"
              className="py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            >
              <div
                className={`lg:col-span-6 space-y-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono-tech text-xs text-[#1C3D6E]">{service.index}</span>
                  <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#141413]">
                    {service.title}
                  </h2>
                </div>
                <p className="text-base text-[#141413] leading-relaxed">{service.summary}</p>
                <p className="text-sm text-[#5C5953] leading-relaxed">{service.approach}</p>

                <div className="pt-2">
                  <h3 className="text-xs font-medium tracking-[0.12em] text-[#5C5953] mb-3">
                    Scope of Commission
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#141413]">
                    {service.scope.map((item) => (
                      <li
                        key={item}
                        className="border-b border-[rgba(20,20,19,0.08)] pb-2"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-6">
                  <a
                    href={`/projects/${service.relatedSlug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/projects/${service.relatedSlug}`);
                    }}
                    className="editorial-link text-sm font-medium text-[#1C3D6E]"
                  >
                    View Related Monograph
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/contact');
                    }}
                    className="text-sm text-[#5C5953] hover:text-[#141413]"
                  >
                    Request Scope Discussion
                  </a>
                </div>
              </div>

              <div
                className={`lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
              >
                <div className="arch-media-frame aspect-[16/10]">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
