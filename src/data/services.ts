export interface ServiceDiscipline {
  index: string;
  id: string;
  title: string;
  summary: string;
  approach: string;
  scope: string[];
  image: string;
  imageAlt: string;
  relatedSlug: string;
}

export const SERVICES: ServiceDiscipline[] = [
  {
    index: '01',
    id: 'architectural-design',
    title: 'Architectural Design',
    summary:
      'Full-lifecycle architectural commissions for cultural institutions, civic pavilions, museums, and sculptural landmarks.',
    approach:
      'We synthesize site topography, daylight choreography, and structural fluid dynamics into unified architectural forms that age with quiet permanence.',
    scope: [
      'Feasibility & Site Masterplanning',
      'Concept & Schematic Architecture',
      'Detailed Tectonic Design',
      'Construction Documentation Oversight',
    ],
    image: '/src/assets/images/hero_pavilion_1795952624779.jpg',
    imageAlt: 'Cantilevered white concrete cultural pavilion illuminated at twilight',
    relatedSlug: 'solis-cultural-pavilion',
  },
  {
    index: '02',
    id: 'interior-architecture',
    title: 'Interior Architecture',
    summary:
      'Bespoke spatial interiors, acoustic auditoriums, museum galleries, and custom-fabricated furniture and millwork.',
    approach:
      'Interior volume is treated as carved light and tactile materiality—balancing lime plaster, honed stone, and acoustic timber without decorative clutter.',
    scope: [
      'Spatial Choreography & Acoustic Tuning',
      'Custom Millwork & Lighting Integration',
      'Material & Finish Curation',
      'Gallery & Exhibition Environments',
    ],
    image: '/src/assets/images/project_interior_atrium_1795952626695.jpg',
    imageAlt: 'Vaulted plaster sanctuary interior with oak acoustic ribs',
    relatedSlug: 'lumina-acoustic-sanctuary',
  },
  {
    index: '03',
    id: 'residential-hospitality',
    title: 'Residential & Hospitality Design',
    summary:
      'Private cliffside residences, terraced urban living towers, and boutique architectural retreats tailored to climate and landscape.',
    approach:
      'Passive solar geometry, deep cantilevered shading, and seamless indoor-outdoor thresholds elevate everyday rituals into calm spatial experiences.',
    scope: [
      'Private Commissions & Custom Estates',
      'Multi-Family Terraced Towers',
      'Boutique Resorts & Wellness Pavilions',
      'Landscape & Water-Court Integration',
    ],
    image: '/src/assets/images/project_desert_villa_1795952625949.jpg',
    imageAlt: 'Desert cantilever residence overlooking an infinity water court at sunset',
    relatedSlug: 'mirage-cantilever-house',
  },
  {
    index: '04',
    id: 'urban-planning',
    title: 'Urban & Waterfront Design',
    summary:
      'Pedestrian-first cultural districts, waterfront promenades, and mixed-use civic infrastructure.',
    approach:
      'We study pedestrian movement vectors and microclimate wind flows to transform fragmented sites into porous, welcoming public realms.',
    scope: [
      'Cultural Precinct Masterplans',
      'Waterfront & Coastal Public Space',
      'Transit-Oriented Mixed-Use Integration',
      'Microclimate & Solar Envelope Studies',
    ],
    image: '/src/assets/images/project_marine_museum_1795952626235.jpg',
    imageAlt: 'Coastal maritime forum and public reflecting plaza',
    relatedSlug: 'kuroshio-maritime-forum',
  },
  {
    index: '05',
    id: 'computational-design',
    title: 'Computational & Parametric Design',
    summary:
      'Algorithmic form-finding, structural shell optimization, and digital-to-fabrication CNC workflows.',
    approach:
      'By linking geometry directly to structural stress and solar radiation metrics, complex doubly-curved architecture becomes rational and buildable.',
    scope: [
      'Parametric Envelope Optimization',
      'Thin-Shell Structural Geometry',
      '5-Axis Timber & Stone Toolpathing',
      'Modular Formwork Rationalization',
    ],
    image: '/src/assets/images/project_atelier_tower_1795952624826.jpg',
    imageAlt: 'Parametric undulating tower balconies and glazed facade',
    relatedSlug: 'vortex-sky-residences',
  },
  {
    index: '06',
    id: 'visualization-spatial',
    title: 'Spatial Prototyping & 3D Visualization',
    summary:
      'Real-time interactive WebGL spatial models, physical scale fabrication, and editorial architectural visualization.',
    approach:
      'Interactive 3D exploration and physical plaster models empower clients and civic stakeholders to experience spatial proportion before ground is broken.',
    scope: [
      'Interactive WebGL Massing & Section Models',
      'Museum-Grade Physical Scale Models',
      'Daylight & Shadow Chronology Studies',
      'Architectural Monograph Documentation',
    ],
    image: '/src/assets/images/studio_atelier_workspace_1795952626136.jpg',
    imageAlt: 'Architectural scale models and monographs inside the design studio',
    relatedSlug: 'atelier-spatial-research',
  },
];
