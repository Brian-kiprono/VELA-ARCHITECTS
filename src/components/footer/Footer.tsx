import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { useRouter } from '../../utils/router';
import { safeHref } from '../../utils/security';
import { StudioLogo } from '../ui/StudioLogo';

export const Footer: React.FC = () => {
  const { navigate } = useRouter();

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-[#141413] text-[#F6F4EF] border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-6">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              aria-label="VELA ARCHITECTS Home"
              className="inline-block"
            >
              <StudioLogo tone="light" />
            </a>
            <p className="max-w-md text-sm leading-relaxed text-[#B8B3A8]">
              {BRAND_CONFIG.tagline} An independent international architectural practice exploring
              sculptural concrete shells, fluid spatial choreography, and tactile interior craft.
            </p>
            <p className="max-w-md text-xs leading-relaxed text-[#B8B3A8]/75">
              {BRAND_CONFIG.demoDisclaimer}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-medium tracking-wider text-[#D4C5A9]">Practice</h2>
            <ul className="space-y-2.5 text-sm text-[#F6F4EF]/85">
              {[
                { label: 'Projects Portfolio', path: '/projects' },
                { label: '3D Spatial Exploration', path: '/exploration' },
                { label: 'Plans & Drawings', path: '/drawings' },
                { label: 'Disciplines & Services', path: '/services' },
                { label: 'Studio & Philosophy', path: '/studio' },
                { label: 'Commission Enquiries', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => handleLink(e, link.path)}
                    className="editorial-link hover:text-[#D4C5A9] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Locations & Social */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-xs font-medium tracking-wider text-[#D4C5A9]">Demonstration Studios</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
              {BRAND_CONFIG.locations.map((loc) => (
                <div key={loc.city} className="space-y-1">
                  <p className="font-medium text-[#F6F4EF]">{loc.city}</p>
                  <p className="text-xs text-[#B8B3A8]">{loc.address}</p>
                  <p className="font-mono-tech text-xs text-[#B8B3A8]/85">{loc.telephone}</p>
                </div>
              ))}
            </div>
            <div className="pt-4 flex flex-wrap items-center gap-5 text-xs text-[#B8B3A8]">
              {BRAND_CONFIG.socialLinks.map((soc) => (
                <a
                  key={soc.label}
                  href={safeHref(soc.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#F6F4EF] transition-colors"
                >
                  {soc.label}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Security Link */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#B8B3A8]">
          <p>© {BRAND_CONFIG.copyrightYear} {BRAND_CONFIG.name}. All conceptual works reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/security-privacy"
              onClick={(e) => handleLink(e, '/security-privacy')}
              className="hover:text-[#F6F4EF] transition-colors"
            >
              Security &amp; Privacy Policy
            </a>
            <a
              href={`mailto:${BRAND_CONFIG.email}`}
              className="hover:text-[#F6F4EF] transition-colors"
            >
              {BRAND_CONFIG.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
