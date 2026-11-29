export interface StudioLocation {
  city: string;
  country: string;
  address: string;
  telephone: string;
  timezone: string;
  coordinates: string;
}

export const BRAND_CONFIG = {
  name: 'VELA ARCHITECTS',
  shortName: 'VELA',
  tagline: 'Fluid Geometry. Spatial Permanence.',
  domain: 'https://vela-architects.example',
  email: 'studio@vela-architects.example',
  pressEmail: 'press@vela-architects.example',
  copyrightYear: 2026,
  demoDisclaimer:
    'Demonstration Architectural Practice — All commissions, team profiles, and technical drawings presented here are original conceptual studies.',
  palette: {
    ivory: '#F6F4EF',
    alabaster: '#FDFCF9',
    stone: '#EAE6DD',
    charcoal: '#141413',
    cobalt: '#1C3D6E',
    limestone: '#D4C5A9',
  },
  locations: [
    {
      city: 'Zurich',
      country: 'Switzerland',
      address: 'Limmatquai 94, 8001 Zurich',
      telephone: '+41 44 580 0190',
      timezone: 'CET',
      coordinates: '47.3728° N, 8.5441° E',
    },
    {
      city: 'Kyoto',
      country: 'Japan',
      address: 'Nakagyo Ward, Karasuma-dori 412',
      telephone: '+81 75 555 0148',
      timezone: 'JST',
      coordinates: '35.0116° N, 135.7681° E',
    },
    {
      city: 'London',
      country: 'United Kingdom',
      address: '18 Clerkenwell Green, EC1R 0DP',
      telephone: '+44 20 7946 0821',
      timezone: 'GMT',
      coordinates: '51.5230° N, 0.1056° W',
    },
  ] as StudioLocation[],
  socialLinks: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'ArchDaily', href: 'https://archdaily.com' },
  ],
} as const;
