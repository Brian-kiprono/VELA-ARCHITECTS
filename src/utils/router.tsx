import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';
import { getProjectBySlug } from '../data/projects';
import { safeHref } from './security';

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  search: '',
  navigate: () => {},
});

interface PageSeoMeta {
  title: string;
  description: string;
}

function getSeoForPath(pathname: string): PageSeoMeta {
  if (pathname === '/') {
    return {
      title: `${BRAND_CONFIG.name} — Fluid Geometry & Spatial Architecture`,
      description:
        'International architecture and interior design practice crafting sculptural buildings, fluid spatial environments, and interactive 3D architectural studies.',
    };
  }
  if (pathname === '/projects') {
    return {
      title: `Projects & Portfolio — ${BRAND_CONFIG.name}`,
      description:
        'Explore sculptural cultural pavilions, residential towers, coastal forums, and bespoke interior architecture across Europe, Asia, and the Middle East.',
    };
  }
  if (pathname.startsWith('/projects/')) {
    const slug = pathname.replace('/projects/', '').split('/')[0];
    const project = getProjectBySlug(slug);
    if (project) {
      return {
        title: `${project.title} (${project.location}) — ${BRAND_CONFIG.name}`,
        description: project.summary,
      };
    }
    return {
      title: `Commission Not Found — ${BRAND_CONFIG.name}`,
      description: 'The requested architectural study could not be located in our archive.',
    };
  }
  if (pathname === '/exploration') {
    return {
      title: `3D Spatial Exploration — ${BRAND_CONFIG.name}`,
      description:
        'Inspect interactive Three.js architectural massing models with exploded structural layers, floor isolation, material finishes, and lighting studies.',
    };
  }
  if (pathname === '/drawings') {
    return {
      title: `Floor Plans & Technical Drawings — ${BRAND_CONFIG.name}`,
      description:
        'Zoomable vector floor plans, longitudinal sections, elevations, and exploded axonometric assemblies for architectural demonstration studies.',
    };
  }
  if (pathname === '/studio') {
    return {
      title: `Studio & Philosophy — ${BRAND_CONFIG.name}`,
      description:
        'Discover the architectural manifesto, parametric methodology, material laboratory, and international leadership of VELA ARCHITECTS.',
    };
  }
  if (pathname === '/services') {
    return {
      title: `Disciplines & Services — ${BRAND_CONFIG.name}`,
      description:
        'Architectural design, interior architecture, urban masterplanning, computational geometry, and 3D spatial visualization services.',
    };
  }
  if (pathname === '/contact') {
    return {
      title: `Project Enquiries & Contact — ${BRAND_CONFIG.name}`,
      description:
        'Initiate a private, cultural, or hospitality commission enquiry with our Zurich, Kyoto, or London architectural demonstration studios.',
    };
  }
  if (pathname === '/security-privacy') {
    return {
      title: `Security & Privacy Architecture — ${BRAND_CONFIG.name}`,
      description:
        'Details on our zero-tracker privacy stance, cryptographic anti-spam protection, content security policy, and input validation.',
    };
  }
  return {
    title: `Page Not Found — ${BRAND_CONFIG.name}`,
    description: 'The requested page could not be found.',
  };
}

function updateHeadMeta(pathname: string): void {
  const { title, description } = getSeoForPath(pathname);
  document.title = title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    canonical.setAttribute('href', `${window.location.origin}${pathname}`);
  }
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locationState, setLocationState] = useState(() => ({
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
  }));

  useEffect(() => {
    updateHeadMeta(locationState.pathname);
  }, [locationState.pathname]);

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname: window.location.pathname || '/',
        search: window.location.search || '',
      });
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const cleanTarget = safeHref(to, '/');
    if (!cleanTarget.startsWith('/')) {
      window.open(cleanTarget, '_blank', 'noopener,noreferrer');
      return;
    }

    const [nextPath, nextSearchRaw] = cleanTarget.split('?');
    const nextSearch = nextSearchRaw ? `?${nextSearchRaw}` : '';

    if (nextPath === window.location.pathname && nextSearch === window.location.search) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.history.pushState({}, '', cleanTarget);
    setLocationState({
      pathname: nextPath || '/',
      search: nextSearch,
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <RouterContext.Provider value={{ pathname: locationState.pathname, search: locationState.search, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter(): RouterContextValue {
  return useContext(RouterContext);
}
