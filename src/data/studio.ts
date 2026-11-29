export interface TeamMember {
  name: string;
  role: string;
  studio: string;
  focus: string;
}

export interface StudioMilestone {
  year: string;
  title: string;
  detail: string;
}

export const STUDIO_DATA = {
  manifestoLead:
    'Architecture is the art of giving stillness to movement. We sculpt spaces where structure, light, and terrain converge into a single continuous gesture.',
  manifestoBody:
    'Founded as an independent international practice, VELA ARCHITECTS operates at the intersection of parametric geometry, tactile craft, and environmental restraint. Every commission—whether a coastal cultural pavilion or an intimate acoustic sanctuary—begins with the quiet discipline of drawing by hand, testing in physical plaster, and validating through real-time spatial computation.',
  benchmarks: [
    { metric: '03', label: 'Demonstration Studios', detail: 'Zurich · Kyoto · London' },
    { metric: '06', label: 'Conceptual Monographs', detail: 'Cultural, Residential & Spatial' },
    { metric: '35%', label: 'Shell Mass Reduction', detail: 'Target in parametric stress studies' },
    { metric: '100%', label: 'Vector & 3D Transparency', detail: 'Interactive inspection built in' },
  ],
  team: [
    {
      name: 'Elena Vance',
      role: 'Founding Principal (Demo Profile)',
      studio: 'Zurich',
      focus: 'Leads cultural commissions, fluid concrete shell tectonics, and spatial direction.',
    },
    {
      name: 'Kenji Takahashi',
      role: 'Director of Spatial Craft (Demo Profile)',
      studio: 'Kyoto',
      focus: 'Oversees interior architecture, acoustic timber joinery, and waterfront projects.',
    },
    {
      name: 'Maren Lindqvist',
      role: 'Head of Computational Form (Demo Profile)',
      studio: 'London',
      focus: 'Directs parametric facade rationalization, structural optimization, and WebGL tools.',
    },
  ] as TeamMember[],
  history: [
    {
      year: '2019',
      title: 'Atelier Foundation in Zurich',
      detail: 'Established as a boutique research studio focused on thin-shell concrete geometry and acoustic interiors.',
    },
    {
      year: '2022',
      title: 'Kyoto Material & Timber Studio',
      detail: 'Opened a sister workshop dedicated to steam-bent timber ribs, charred cedar, and coastal stone craft.',
    },
    {
      year: '2024',
      title: 'London Computational Practice',
      detail: 'Expanded urban masterplanning and real-time architectural 3D visualization capabilities.',
    },
    {
      year: '2026',
      title: 'Open Digital Monograph Platform',
      detail: 'Launched interactive 3D and vector documentation standards for transparent client collaboration.',
    },
  ] as StudioMilestone[],
} as const;
