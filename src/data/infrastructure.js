import panoramaImg from '../assets/infrastructure/factory-panorama.jpg';
import cncBayImg from '../assets/cnc/cnc-850.jpg';
import assemblyBayImg from '../assets/automation/au-01.jpg';
import testingBayImg from '../assets/quality/cmm-inspection.png';

export const INFRASTRUCTURE_STATISTICS = [
  { value: '30,000 sq. ft.', label: 'Manufacturing Facility (Fictional Demo)' },
  { value: '20+', label: 'Production Equipment Configurations (Demo)' },
  { value: '5', label: 'Dedicated Manufacturing Zones (Demo)' },
  { value: '50+', label: 'Engineering & Production Personnel (Demo)' },
];

export const INFRASTRUCTURE_PANELS = [
  {
    title: 'Primary Manufacturing Hall',
    caption: 'Illustrative industrial floor layout and conveyor integration view',
    image: panoramaImg,
    alt: 'Illustrative industrial manufacturing hall with material handling system',
  },
  {
    title: 'Precision Machining Bay',
    caption: 'Illustrative CNC machining equipment zone',
    image: cncBayImg,
    alt: 'Illustrative precision CNC machining centre inside a production bay',
  },
  {
    title: 'Assembly & Automation Zone',
    caption: 'Illustrative equipment integration and robotic station',
    image: assemblyBayImg,
    alt: 'Illustrative automated industrial assembly cell',
  },
  {
    title: 'Inspection & Validation Lab',
    caption: 'Illustrative coordinate measurement and quality verification area',
    image: testingBayImg,
    alt: 'Illustrative 5-axis coordinate measurement inspection machine',
  },
];

export const INFRASTRUCTURE_AREAS = [
  {
    id: 'design-studio',
    code: 'ZONE-01',
    name: 'Engineering Design Studio',
    capability: 'Mechanical design and conceptual development',
    details:
      'Dedicated to conceptual 3D equipment layout, interference studies, bill-of-materials planning and application engineering coordination.',
  },
  {
    id: 'cnc-machining',
    code: 'ZONE-02',
    name: 'CNC Machining Area',
    capability: 'Precision component manufacturing concepts',
    details:
      'Configured to illustrate multi-axis milling, turning and precision boring of machine slides, manifolds, shafts and fixture plates.',
  },
  {
    id: 'fabrication-workshop',
    code: 'ZONE-03',
    name: 'Fabrication Workshop',
    capability: 'Metal fabrication and structural assembly',
    details:
      'Focused on heavy machine frames, sheet-metal enclosures, base beds and structural weldments built around rigidity requirements.',
  },
  {
    id: 'welding-area',
    code: 'ZONE-04',
    name: 'Welding Area',
    capability: 'Suitable industrial joining processes',
    details:
      'Represents structured joining operations for mild steel, alloy steel and stainless structures matched to component requirements.',
  },
  {
    id: 'machine-assembly',
    code: 'ZONE-05',
    name: 'Machine Assembly Area',
    capability: 'Equipment assembly and integration',
    details:
      'Dedicated floor bays for mechanical sub-assembly fitment, guideway alignment, hydraulic piping and pneumatic manifold mounting.',
  },
  {
    id: 'electrical-integration',
    code: 'ZONE-06',
    name: 'Electrical Integration Area',
    capability: 'Control panel and electrical integration concepts',
    details:
      'Illustrates control cabinet wiring, PLC/HMI mounting, field sensor termination and safety relay circuit verification concepts.',
  },
  {
    id: 'quality-inspection',
    code: 'ZONE-07',
    name: 'Quality Inspection Area',
    capability: 'Dimensional and functional verification',
    details:
      'Equipped conceptually for incoming material checks, geometric alignment verification and component dimensional inspection.',
  },
  {
    id: 'testing-validation',
    code: 'ZONE-08',
    name: 'Testing and Validation Area',
    capability: 'Illustrative equipment performance assessment',
    details:
      'Allocated for dry-run cycle checks, hydraulic pressure stability verification and pre-dispatch acceptance walkthroughs.',
  },
  {
    id: 'spare-parts',
    code: 'ZONE-09',
    name: 'Spare Parts Storage',
    capability: 'Component and replacement part organisation',
    details:
      'Organised storage concept for standard hardware, seals, bearings, actuators and assembly spares.',
  },
  {
    id: 'dispatch-area',
    code: 'ZONE-10',
    name: 'Dispatch Area',
    capability: 'Machinery packaging and dispatch preparation',
    details:
      'Dedicated bay for protective crating, moisture barrier wrapping, rigging coordination and transport loading.',
  },
];
