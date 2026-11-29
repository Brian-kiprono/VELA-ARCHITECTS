export type DrawingType = 'Floor Plan' | 'Mezzanine Plan' | 'Longitudinal Section' | 'West Elevation' | 'Exploded Axonometric';

export interface ArchitecturalDrawing {
  id: string;
  projectSlug: string;
  projectTitle: string;
  sheetNumber: string;
  type: DrawingType;
  scale: string;
  datum: string;
  caption: string;
  disclaimer: string;
}

export const DRAWINGS: ArchitecturalDrawing[] = [
  {
    id: 'solis-plan-l1',
    projectSlug: 'solis-cultural-pavilion',
    projectTitle: 'Solis Cultural Pavilion',
    sheetNumber: 'A-101',
    type: 'Floor Plan',
    scale: '1 : 200 @ A1',
    datum: 'LEVEL 00 · +0.00m',
    caption: 'Ground arrival court, elliptical sculpture gallery, reflecting basin edge, and acoustic foyer circulation.',
    disclaimer: 'Illustrative Conceptual Study — Not for Construction',
  },
  {
    id: 'solis-plan-l2',
    projectSlug: 'solis-cultural-pavilion',
    projectTitle: 'Solis Cultural Pavilion',
    sheetNumber: 'A-102',
    type: 'Mezzanine Plan',
    scale: '1 : 200 @ A1',
    datum: 'LEVEL 01 · +5.40m',
    caption: 'Suspended cantilevered reading ribbon overlooking the main hall and northern daylight oculus.',
    disclaimer: 'Illustrative Conceptual Study — Not for Construction',
  },
  {
    id: 'solis-section-aa',
    projectSlug: 'solis-cultural-pavilion',
    projectTitle: 'Solis Cultural Pavilion',
    sheetNumber: 'A-301',
    type: 'Longitudinal Section',
    scale: '1 : 150 @ A1',
    datum: 'SECTION A-A',
    caption: 'Post-tensioned shell thickness profile (680mm pier to 140mm eave), reflecting pool foundation, and clerestory light angles.',
    disclaimer: 'Illustrative Conceptual Study — Not for Construction',
  },
  {
    id: 'solis-elevation-w',
    projectSlug: 'solis-cultural-pavilion',
    projectTitle: 'Solis Cultural Pavilion',
    sheetNumber: 'A-201',
    type: 'West Elevation',
    scale: '1 : 200 @ A1',
    datum: 'WATERFRONT DATUM',
    caption: 'Primary riverside facade illustrating the 24.5m concrete cantilever above the low-iron curved curtain wall.',
    disclaimer: 'Illustrative Conceptual Study — Not for Construction',
  },
  {
    id: 'solis-axon',
    projectSlug: 'solis-cultural-pavilion',
    projectTitle: 'Solis Cultural Pavilion',
    sheetNumber: 'A-401',
    type: 'Exploded Axonometric',
    scale: 'NTS · DIAGRAM',
    datum: 'TECTONIC ASSEMBLY',
    caption: 'Stratified structural diagram separating outer concrete shell, acoustic timber ribs, glazed envelope, and basalt plinth.',
    disclaimer: 'Illustrative Conceptual Study — Not for Construction',
  },
];
