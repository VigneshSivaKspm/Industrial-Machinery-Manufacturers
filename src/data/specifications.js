export const COMPARISON_MODELS = [
  {
    id: 'hp-50',
    model: 'LEO Industrial HP-50',
    shortName: 'HP-50',
    category: 'Hydraulic Press (Illustrative)',
  },
  {
    id: 'hp-100',
    model: 'LEO Industrial HP-100',
    shortName: 'HP-100',
    category: 'Hydraulic Press (Illustrative)',
    highlighted: true,
  },
  {
    id: 'hp-200',
    model: 'LEO Industrial HP-200',
    shortName: 'HP-200',
    category: 'Hydraulic Press (Illustrative)',
  },
];

export const COMPARISON_ROWS = [
  {
    parameter: 'Nominal Press Capacity',
    values: ['50 tonnes', '100 tonnes', '200 tonnes'],
    isMono: true,
  },
  {
    parameter: 'Illustrative Stroke',
    values: ['250mm', '350mm', '450mm'],
    isMono: true,
  },
  {
    parameter: 'Table Dimensions',
    values: ['600 × 500mm', '800 × 600mm', '1,200 × 800mm'],
    isMono: true,
  },
  {
    parameter: 'Illustrative Motor Rating',
    values: ['7.5kW', '11kW', '22kW'],
    isMono: true,
  },
  {
    parameter: 'Control Concept',
    values: ['Application-specific', 'Application-specific', 'Application-specific'],
    isMono: false,
  },
  {
    parameter: 'Frame Configuration',
    values: ['H-frame concept', 'H-frame concept', 'Custom frame concept'],
    isMono: false,
  },
  {
    parameter: 'Intended Application',
    values: [
      'Light pressing',
      'General industrial pressing',
      'Higher-capacity applications',
    ],
    isMono: false,
  },
];

export const SPECIFICATION_EXPLANATIONS = [
  {
    term: 'Nominal Capacity',
    explanation:
      'Indicative maximum pressing force capacity used as a baseline reference; actual force requirements depend on material thickness, tooling geometry and forming method.',
  },
  {
    term: 'Stroke Length',
    explanation:
      'Total vertical ram travel distance, evaluated alongside daylight opening and shut height to verify part loading clearance.',
  },
  {
    term: 'Working Dimensions',
    explanation:
      'Usable bolster or bed footprint available for mounting dies, fixtures and material-handling interfaces.',
  },
  {
    term: 'Motor Rating',
    explanation:
      'Illustrative prime-mover power capacity paired with hydraulic pump displacement to support target cycle times and pressure curves.',
  },
  {
    term: 'Machine Configuration',
    explanation:
      'Structural frame layout (such as H-frame or custom column geometry) selected around deflection limits and operator access.',
  },
  {
    term: 'Application Compatibility',
    explanation:
      'Actual machinery selection depends on application-specific engineering assessment, material behaviour, duty cycle and safety integration.',
  },
];
