export type ProjectCategory =
  | 'Cultural'
  | 'Residential'
  | 'Interior Design'
  | 'Hospitality'
  | 'Urban Design'
  | 'Experimental';

export type EditorialVariant = 'monolith' | 'narrative' | 'spatial';

export interface ProjectMaterial {
  name: string;
  finish: string;
  origin: string;
  swatchHex: string;
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectGalleryPlate {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: '16/9' | '4/3' | '3/2';
}

export interface ArchitecturalProject {
  index: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  disciplines: string[];
  location: string;
  year: string;
  status: string;
  featured: boolean;
  editorialVariant: EditorialVariant;
  modelPresetId: 'solis-pavilion' | 'vortex-tower' | 'kuroshio-forum';
  heroImage: string;
  heroAlt: string;
  summary: string;
  overview: string;
  philosophy: string;
  conceptDevelopment: string;
  interiorNarrative: string;
  materials: ProjectMaterial[];
  specifications: ProjectSpec[];
  gallery: ProjectGalleryPlate[];
  relatedSlugs: string[];
}

export const PROJECT_CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Cultural',
  'Residential',
  'Interior Design',
  'Hospitality',
  'Urban Design',
  'Experimental',
] as const;

export const PROJECTS: ArchitecturalProject[] = [
  {
    index: '01',
    slug: 'solis-cultural-pavilion',
    title: 'Solis Cultural Pavilion',
    subtitle: 'Cantilevered concrete ribbons over a tranquil civic reflecting basin',
    category: 'Cultural',
    disciplines: ['Architecture', 'Computational Design', 'Spatial Design'],
    location: 'Basel, Switzerland',
    year: '2026',
    status: 'Conceptual Commission Study',
    featured: true,
    editorialVariant: 'monolith',
    modelPresetId: 'solis-pavilion',
    heroImage: '/src/assets/images/hero_pavilion_1795952624779.jpg',
    heroAlt:
      'Solis Cultural Pavilion featuring sweeping white architectural concrete ribbons cantilevered over a dark reflecting pool at twilight',
    summary:
      'A civic arts pavilion organized around two sweeping post-tensioned concrete shells that fold seamlessly into a public water court.',
    overview:
      'Conceived for a riverside cultural precinct in Basel, the Solis Cultural Pavilion dissolves the boundary between structural roof and civic plaza. Rather than stacking conventional floors, two continuous doubly-curved shells rise from sculpted plinth piers, framing column-free exhibition galleries bathed in diffused twilight reflections.',
    philosophy:
      'Every curve responds directly to pedestrian desire lines across the waterfront promenade. Structural thickness tapers from 680mm at primary compression arches down to 140mm along the cantilevered eaves, achieving visual weightlessness without decorative ornament.',
    conceptDevelopment:
      'Parametric finite-element studies guided the geometry of the central oculus and glazed ribbon atrium. By aligning the structural ribs with acoustic deflection angles, the main foyer doubles as an unamplified chamber performance hall.',
    interiorNarrative:
      'Inside, curved low-iron structural glazing allows visitors to read the reflecting basin as a continuous datum plane. Acoustic plaster vaults absorb ambient city reverberation while guiding natural daylight deep into the lower gallery.',
    materials: [
      {
        name: 'White Ultra-High-Performance Concrete',
        finish: 'Board-honed satin mineral coat',
        origin: 'Jura Limestone Aggregate',
        swatchHex: '#ECE9E1',
      },
      {
        name: 'Low-Iron Laminated Structural Glass',
        finish: 'Anti-reflective acoustic interlayer',
        origin: 'Basel Fabrication Study',
        swatchHex: '#C7D3DC',
      },
      {
        name: 'Honed Black Basalt',
        finish: 'Flamed & water-jet slip resistant',
        origin: 'Eifel Quarry Spec',
        swatchHex: '#252627',
      },
      {
        name: 'Brushed Muntz Brass',
        finish: 'Natural living patina',
        origin: 'Interior Threshold Trim',
        swatchHex: '#A78B5B',
      },
    ],
    specifications: [
      { label: 'Gross Floor Area', value: '6,400 m²' },
      { label: 'Maximum Cantilever', value: '24.5 m' },
      { label: 'Structural System', value: 'Post-tensioned shell & diagrid core' },
      { label: 'Daylight Factor', value: '4.2% average gallery plane' },
      { label: 'Documentation Tier', value: 'Fictional Demonstration Study' },
    ],
    gallery: [
      {
        id: 'solis-1',
        src: '/src/assets/images/hero_pavilion_1795952624779.jpg',
        alt: 'Twilight exterior perspective of Solis Cultural Pavilion reflected in still basin',
        caption: 'West elevation over the civic reflecting basin at blue hour',
        aspect: '16/9',
      },
      {
        id: 'solis-2',
        src: '/src/assets/images/project_interior_atrium_1795952626695.jpg',
        alt: 'Sculptural interior plaster vault and timber rib gallery atrium',
        caption: 'Acoustic vault study and clerestory daylight distribution',
        aspect: '4/3',
      },
    ],
    relatedSlugs: ['kuroshio-maritime-forum', 'lumina-acoustic-sanctuary'],
  },
  {
    index: '02',
    slug: 'vortex-sky-residences',
    title: 'Vortex Sky Residences',
    subtitle: 'Stratified living terraces woven into vertical botanical gardens',
    category: 'Residential',
    disciplines: ['Architecture', 'Urban Design', 'Interior Design'],
    location: 'Singapore',
    year: '2025',
    status: 'Conceptual Commission Study',
    featured: true,
    editorialVariant: 'spatial',
    modelPresetId: 'vortex-tower',
    heroImage: '/src/assets/images/project_atelier_tower_1795952624826.jpg',
    heroAlt:
      'Vortex Sky Residences tower displaying fluid undulating white concrete balconies and lush sky gardens',
    summary:
      'A mid-rise residential tower where shifting slab contours carve shaded microclimates and multi-level sky gardens.',
    overview:
      'Designed for dense tropical urbanism, Vortex Sky Residences reimagines high-density living as a continuous vertical landscape. Each floor plate shifts smoothly along a parametric spline, creating deep cantilevered overhangs that shade recessed glazing while supporting native canopy planting.',
    philosophy:
      'Passive environmental performance drives the silhouette. Deep soffit projections reduce solar heat gain by 42% in conceptual thermal modeling, allowing cross-ventilated living rooms to open directly onto private landscaped loggias.',
    conceptDevelopment:
      'Rather than repeating an identical floor plan upward, the tower organizes 38 bespoke residences around an offset structural spine. Double-height sky courts punctuate every sixth level as shared neighborhood sanctuaries.',
    interiorNarrative:
      'Interiors pair honed pale travertine floors with curved acoustic millwork that echoes the exterior slab geometry, eliminating sharp corridor turns in favor of fluid spatial thresholds.',
    materials: [
      {
        name: 'Precast GFRC Facade Ribbon',
        finish: 'Hydrophobic ivory mineral glaze',
        origin: 'Modular Parametric Formwork',
        swatchHex: '#EDEBE4',
      },
      {
        name: 'Solar-Control Curved Curtain Wall',
        finish: 'Spectrally selective low-E tint',
        origin: 'Tropical Envelope Spec',
        swatchHex: '#7A9096',
      },
      {
        name: 'Roman Vein-Cut Travertine',
        finish: 'Unfilled matte honed',
        origin: 'Terrace & Lobby Paving',
        swatchHex: '#D5CBB8',
      },
    ],
    specifications: [
      { label: 'Gross Floor Area', value: '18,200 m²' },
      { label: 'Building Height', value: '96.0 m (24 Levels)' },
      { label: 'Landscaped Terrace Ratio', value: '115% site area replacement' },
      { label: 'Facade Shading Depth', value: '1.8 m – 4.2 m variable' },
      { label: 'Documentation Tier', value: 'Fictional Demonstration Study' },
    ],
    gallery: [
      {
        id: 'vortex-1',
        src: '/src/assets/images/project_atelier_tower_1795952624826.jpg',
        alt: 'Upward facade view of Vortex Sky Residences undulating balconies and greenery',
        caption: 'Terraced podium and undulating residential loggias',
        aspect: '4/3',
      },
      {
        id: 'vortex-2',
        src: '/src/assets/images/studio_atelier_workspace_1795952626136.jpg',
        alt: 'Physical white architectural massing models in the studio',
        caption: 'Iterative physical massing studies at 1:200 scale',
        aspect: '4/3',
      },
    ],
    relatedSlugs: ['solis-cultural-pavilion', 'mirage-cantilever-house'],
  },
  {
    index: '03',
    slug: 'kuroshio-maritime-forum',
    title: 'Kuroshio Maritime Forum',
    subtitle: 'Basalt wave-shell rising above tidal coastal pools',
    category: 'Cultural',
    disciplines: ['Architecture', 'Urban Design', 'Experimental'],
    location: 'Naoshima, Japan',
    year: '2025',
    status: 'Conceptual Commission Study',
    featured: true,
    editorialVariant: 'narrative',
    modelPresetId: 'kuroshio-forum',
    heroImage: '/src/assets/images/project_marine_museum_1795952626235.jpg',
    heroAlt:
      'Kuroshio Maritime Forum with sweeping dark basalt and brushed aluminum shell curving toward the sea',
    summary:
      'A coastal research and exhibition forum sheltered beneath a single aerodynamic basalt-clad shell touching the shoreline.',
    overview:
      'Positioned along a rugged coastal headland, the Kuroshio Maritime Forum acts as an architectural threshold between land and sea. A sweeping monocoque roof clad in dark basalt composite and marine-grade anodized aluminum rises from the promenade, framing panoramic ocean vistas through a sheltered public boardwalk.',
    philosophy:
      'Coastal architecture must yield to wind and salt rather than fight them. The roof profile was shaped in computational wind-tunnel simulations to deflect gale uplift while funneling sea breezes across shallow tidal reflection courts.',
    conceptDevelopment:
      'Beneath the single overarching canopy sit three independent glazed pavilions: an oceanography archive, a tidal observatory, and a public lecture theater connected by a stepped stone quay.',
    interiorNarrative:
      'Dark charred cedar walls and raw concrete plinths establish a quiet, contemplative backdrop for oceanographic instruments and nocturnal horizon projections.',
    materials: [
      {
        name: 'Marine-Grade Anodized Aluminum',
        finish: 'Deep graphite brushed cassette',
        origin: 'Double-Curved Roof Cladding',
        swatchHex: '#2E3134',
      },
      {
        name: 'Split-Face Coastal Basalt',
        finish: 'Thermal cleft slate finish',
        origin: 'Tidal Quay & Plinth',
        swatchHex: '#1F2122',
      },
      {
        name: 'Yakisugi Charred Cedar',
        finish: 'Oil-sealed matte timber',
        origin: 'Exhibition Gallery Lining',
        swatchHex: '#332E2A',
      },
    ],
    specifications: [
      { label: 'Gross Floor Area', value: '4,850 m²' },
      { label: 'Clear Canopy Span', value: '48.0 m' },
      { label: 'Coastal Setback', value: 'Tidal datum +3.4 m' },
      { label: 'Primary Structure', value: 'Tubular steel spaceframe + composite shell' },
      { label: 'Documentation Tier', value: 'Fictional Demonstration Study' },
    ],
    gallery: [
      {
        id: 'kuroshio-1',
        src: '/src/assets/images/project_marine_museum_1795952626235.jpg',
        alt: 'Coastal elevation of Kuroshio Maritime Forum overlooking ocean and reflecting plaza',
        caption: 'North-west coastal approach and tidal reflection plaza',
        aspect: '4/3',
      },
      {
        id: 'kuroshio-2',
        src: '/src/assets/images/hero_pavilion_1795952624779.jpg',
        alt: 'Evening lighting study showing warm glazed volume beneath concrete shell',
        caption: 'Nocturnal illumination study of glazed gallery volume',
        aspect: '16/9',
      },
    ],
    relatedSlugs: ['solis-cultural-pavilion', 'atelier-spatial-research'],
  },
  {
    index: '04',
    slug: 'lumina-acoustic-sanctuary',
    title: 'Lumina Acoustic Sanctuary',
    subtitle: 'Carved plaster vaults and laminated oak ribs for chamber sound',
    category: 'Interior Design',
    disciplines: ['Interior Design', 'Spatial Design', 'Computational Design'],
    location: 'Vienna, Austria',
    year: '2026',
    status: 'Conceptual Interior Study',
    featured: true,
    editorialVariant: 'monolith',
    modelPresetId: 'solis-pavilion',
    heroImage: '/src/assets/images/project_interior_atrium_1795952626695.jpg',
    heroAlt:
      'Lumina Acoustic Sanctuary interior featuring curved ivory plaster vaults, oak structural ribs, and clerestory skylights',
    summary:
      'An intimate 220-seat chamber music hall and contemplative gallery carved from continuous lime plaster and bent European oak.',
    overview:
      'Inserted within a historic masonry shell in central Vienna, the Lumina Acoustic Sanctuary inserts a free-flowing acoustic vessel inside an existing courtyard envelope. Continuous ivory lime-plaster vaults meet steam-bent oak ribs, tuning reverberation times specifically for string quartets and contemporary soloists.',
    philosophy:
      'Sound is architecture experienced over time. Every rib spacing and plaster curvature radius was computed to eliminate standing-wave flutter while bringing soft northern daylight across the stage.',
    conceptDevelopment:
      'A suspended mezzanine ribbon wraps the perimeter on a single cantilevered edge, offering listeners elevated acoustic vantage points without visual columns.',
    interiorNarrative:
      'Honed pale terrazzo flooring grounds the luminous timber and plaster volume, creating a serene tonal continuity from foyer threshold to performance stage.',
    materials: [
      {
        name: 'Hand-Troweled Lime Acoustic Plaster',
        finish: 'Porous mineral ivory matte',
        origin: 'Vaulted Acoustic Envelope',
        swatchHex: '#EDE8DD',
      },
      {
        name: 'Quarter-Sawn European White Oak',
        finish: 'Raw soap-washed matte',
        origin: 'CNC-Milled Acoustic Ribs',
        swatchHex: '#B68F62',
      },
      {
        name: 'Palladian Fine Terrazzo',
        finish: 'Diamond-honed micro aggregate',
        origin: 'Seamless Foyer Floor',
        swatchHex: '#D8D6D0',
      },
    ],
    specifications: [
      { label: 'Interior Area', value: '1,920 m²' },
      { label: 'Reverberation Time (RT60)', value: '1.45 s target chamber tuning' },
      { label: 'Seating Capacity', value: '220 acoustic seats' },
      { label: 'Timber Rib Count', value: '34 bespoke laminated arches' },
      { label: 'Documentation Tier', value: 'Fictional Demonstration Study' },
    ],
    gallery: [
      {
        id: 'lumina-1',
        src: '/src/assets/images/project_interior_atrium_1795952626695.jpg',
        alt: 'Main auditorium and vaulted mezzanine gallery inside Lumina Acoustic Sanctuary',
        caption: 'Chamber hall looking toward clerestory skylight and oak ribs',
        aspect: '4/3',
      },
      {
        id: 'lumina-2',
        src: '/src/assets/images/studio_atelier_workspace_1795952626136.jpg',
        alt: 'Studio acoustic scale models resting on travertine table',
        caption: 'Acoustic shell modeling inside the Zurich studio',
        aspect: '4/3',
      },
    ],
    relatedSlugs: ['solis-cultural-pavilion', 'mirage-cantilever-house'],
  },
  {
    index: '05',
    slug: 'mirage-cantilever-house',
    title: 'Mirage Cantilever House',
    subtitle: 'Earthen limestone ribbons anchored into desert sandstone cliffs',
    category: 'Hospitality',
    disciplines: ['Architecture', 'Residential', 'Interior Design'],
    location: 'AlUla, Saudi Arabia',
    year: '2025',
    status: 'Conceptual Retreat Study',
    featured: false,
    editorialVariant: 'spatial',
    modelPresetId: 'kuroshio-forum',
    heroImage: '/src/assets/images/project_desert_villa_1795952625949.jpg',
    heroAlt:
      'Mirage Cantilever House with fluid limestone concrete ribbons cantilevered over a desert infinity pool at sunset',
    summary:
      'A private desert sanctuary and boutique guest residence sculpted to emerge directly from wind-eroded sandstone escarpments.',
    overview:
      'Anchored lightly into an elevated canyon shelf, Mirage Cantilever House extends horizontally toward the desert horizon via two sweeping limestone-pigmented concrete ribbons. Beneath the main living deck, a shaded infinity water court cools prevailing desert winds before they enter the lower suites.',
    philosophy:
      'Rather than imposing a rectilinear box onto an ancient geological landscape, the residence adopts the stratified fluid contours of wind-carved rock.',
    conceptDevelopment:
      'Deep cantilevered eaves shield floor-to-ceiling low-iron glass from high-angle zenith sun while framing low-angle twilight horizons across the canyon floor.',
    interiorNarrative:
      'Inside, pigmented mineral plaster walls, recessed bronze lighting channels, and sunken conversation lounges celebrate quiet shadow and tactile stone.',
    materials: [
      {
        name: 'Sandstone-Pigmented Concrete',
        finish: 'Sandblasted mineral aggregate',
        origin: 'Local Desert Silt Blend',
        swatchHex: '#C5A888',
      },
      {
        name: 'Bronze-Anodized Mullions',
        finish: 'Satin architectural patina',
        origin: 'Recessed Glazing Frames',
        swatchHex: '#594636',
      },
      {
        name: 'Split Canyon Flagstone',
        finish: 'Natural cleft courtyard paving',
        origin: 'Site-Salvaged Stone',
        swatchHex: '#9D7B5E',
      },
    ],
    specifications: [
      { label: 'Gross Floor Area', value: '1,180 m²' },
      { label: 'Cantilever Projection', value: '14.2 m over canyon slope' },
      { label: 'Passive Cooling Strategy', value: 'Evaporative court & thermal mass' },
      { label: 'Documentation Tier', value: 'Fictional Demonstration Study' },
    ],
    gallery: [
      {
        id: 'mirage-1',
        src: '/src/assets/images/project_desert_villa_1795952625949.jpg',
        alt: 'Golden hour view of Mirage Cantilever House over canyon infinity pool',
        caption: 'Upper living terrace and evaporative water court at dusk',
        aspect: '16/9',
      },
    ],
    relatedSlugs: ['vortex-sky-residences', 'lumina-acoustic-sanctuary'],
  },
  {
    index: '06',
    slug: 'atelier-spatial-research',
    title: 'Parametric Shell Research Lab',
    subtitle: 'Physical fabrication, computational tectonics, and robotic timber tooling',
    category: 'Experimental',
    disciplines: ['Computational Design', 'Experimental', 'Spatial Design'],
    location: 'Zurich, Switzerland',
    year: '2026',
    status: 'Ongoing Studio Research',
    featured: false,
    editorialVariant: 'narrative',
    modelPresetId: 'vortex-tower',
    heroImage: '/src/assets/images/studio_atelier_workspace_1795952626136.jpg',
    heroAlt:
      'Architectural studio workspace displaying physical sculptural white models on a long travertine table',
    summary:
      'Our internal architectural laboratory testing doubly-curved thin-shell formwork, zero-waste timber milling, and spatial acoustics.',
    overview:
      'Every built commission at Vela Architects begins as a physical and algorithmic investigation inside our Zurich fabrication atelier. Here, architects, structural mathematicians, and model-makers test how fluid geometry can reduce embodied carbon by placing structural mass strictly along principal stress trajectories.',
    philosophy:
      'Fluidity is never arbitrary styling; when forces flow along continuous surfaces, thin shells require up to 35% less concrete than rectilinear slab-and-column grids.',
    conceptDevelopment:
      'Physical 1:50 SLS polymer and milled plaster models sit beside real-time structural solvers, ensuring every digital spline translates cleanly to constructible site geometry.',
    interiorNarrative:
      'The workspace itself embodies spatial clarity: raw cast concrete walls, matte travertine model benches, and uninterrupted north-facing daylight.',
    materials: [
      {
        name: 'High-Density Cast Plaster',
        finish: 'Unsealed architectural model white',
        origin: 'In-House Atelier Casting',
        swatchHex: '#F2EFE9',
      },
      {
        name: 'Cross-Laminated Beech',
        finish: '5-axis CNC sculpted prototype',
        origin: 'Swiss Timber Research',
        swatchHex: '#C7A987',
      },
    ],
    specifications: [
      { label: 'Research Focus', value: 'Thin-shell structural optimization' },
      { label: 'Prototyping Scale', value: '1:200 massing to 1:5 joint mockups' },
      { label: 'Embodied Carbon Target', value: '-30% structural mass vs baseline' },
      { label: 'Documentation Tier', value: 'Studio Research Monograph' },
    ],
    gallery: [
      {
        id: 'research-1',
        src: '/src/assets/images/studio_atelier_workspace_1795952626136.jpg',
        alt: 'Architects reviewing sculptural white building models in daylight studio',
        caption: 'Physical shell prototypes along the primary Zurich model bench',
        aspect: '4/3',
      },
    ],
    relatedSlugs: ['solis-cultural-pavilion', 'kuroshio-maritime-forum'],
  },
];

export function getProjectBySlug(slug: string): ArchitecturalProject | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
