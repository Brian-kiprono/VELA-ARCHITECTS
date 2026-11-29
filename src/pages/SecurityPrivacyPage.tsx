import React from 'react';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { useRouter } from '../utils/router';

export const SecurityPrivacyPage: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-14 lg:py-20">
      <div className="max-w-3xl space-y-10">
        <header className="space-y-4 pb-10 border-b border-[rgba(20,20,19,0.12)]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#5C5953] hover:text-[#141413]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to Studio
          </a>
          <p className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
            Trust &amp; Data Protection
          </p>
          <h1 className="font-display text-[clamp(2.2rem,4.5vw,3.75rem)] leading-[1.06] font-normal text-[#141413]">
            Security &amp; Privacy Architecture
          </h1>
          <p className="text-base text-[#5C5953] leading-relaxed">
            VELA ARCHITECTS is engineered around strict privacy minimization, zero third-party
            behavioral tracking, and defense-in-depth application security.
          </p>
        </header>

        <div className="space-y-8 text-sm leading-relaxed text-[#5C5953]">
          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#141413] flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#1C3D6E]" aria-hidden="true" />
              Zero Third-Party Trackers &amp; Local Asset Hosting
            </h2>
            <p>
              All portfolio photography, architectural vector drawings, and interactive 3D geometry
              are served directly from first-party origin assets. No advertising pixels, session
              replay scripts, or third-party tracking cookies are loaded.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#141413] flex items-center gap-2.5">
              <Lock className="w-5 h-5 text-[#1C3D6E]" aria-hidden="true" />
              Cryptographic Enquiry Verification &amp; Input Hardening
            </h2>
            <p>
              Commission enquiries submitted through the studio contact route are protected by
              single-use HMAC-SHA256 challenge tokens, origin verification headers, sliding-window
              rate limits, honeypot bot traps, strict allowlisted schema validation, and
              control-character sanitization.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#141413]">
              Browser Content Security &amp; Safe Exports
            </h2>
            <p>
              Every HTTP response enforces strict Content-Security-Policy, X-Content-Type-Options,
              Referrer-Policy, and Permissions-Policy headers. Dynamic URLs are validated against
              explicit safe schemes, and downloadable SVG drawings are sanitized prior to file
              export.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
