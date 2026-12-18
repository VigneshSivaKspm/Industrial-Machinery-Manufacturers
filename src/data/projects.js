import au01Img from '../assets/automation/au-01.jpg';
import hp100Img from '../assets/hydraulic/hp-100.jpg';
import conveyorImg from '../assets/projects/project-conveyor.jpg';
import mx1000Img from '../assets/machinery/mx-1000.jpg';
import cncCloseupImg from '../assets/manufacturing/cnc-closeup.jpg';
import packagingImg from '../assets/projects/project-packaging.jpg';

export const PROJECTS_DATA = [
  {
    id: 'project-01',
    code: 'Project 01',
    title: 'Automated Component Assembly Station',
    industry: 'Automotive Components',
    challenge:
      'Coordinating repetitive component assembly operations within a defined production environment.',
    concept:
      'A custom assembly station combining mechanical fixtures, suitable automation components and structured process sequencing.',
    considerations: [
      'Component orientation consistency and ergonomic operator load height',
      'Fixture repeatability and in-line sensor presence verification',
      'Interlocked safety enclosure and cycle-time pacing alignment',
    ],
    image: au01Img,
    imageAlt: 'Illustrative automated component assembly station case study',
  },
  {
    id: 'project-02',
    code: 'Project 02',
    title: 'Hydraulic Forming Equipment',
    industry: 'Metal Fabrication',
    challenge:
      'Selecting equipment for application-specific metal forming requirements.',
    concept:
      'A hydraulic press configuration concept developed around material characteristics, working dimensions and process requirements.',
    considerations: [
      'Forming tonnage margin, ram parallelism and stroke length',
      'Die changeover convenience and bolster T-slot layout',
      'Optical guarding integration and hydraulic thermal stability',
    ],
    image: hp100Img,
    imageAlt: 'Illustrative hydraulic forming press equipment case study',
  },
  {
    id: 'project-03',
    code: 'Project 03',
    title: 'Integrated Conveyor Line',
    industry: 'Packaging and FMCG',
    challenge:
      'Organising material movement between production and packaging stages.',
    concept:
      'A modular conveyor layout concept designed around product dimensions, process flow and available floor space.',
    considerations: [
      'Line speed synchronisation and gentle transfer at curve transitions',
      'Accumulation buffer zones and maintenance walkway clearances',
      'Variable frequency drive control and guide-rail adjustability',
    ],
    image: conveyorImg,
    imageAlt: 'Illustrative integrated industrial conveyor line case study',
  },
  {
    id: 'project-04',
    code: 'Project 04',
    title: 'Industrial Mixing System',
    industry: 'Process Manufacturing',
    challenge:
      'Developing an equipment configuration suitable for defined material mixing requirements.',
    concept:
      'An application-specific mixing vessel and drive-system concept requiring material and process assessment.',
    considerations: [
      'Alloy selection matched to process chemistry and cleaning protocol',
      'Impeller geometry, motor torque curve and shaft sealing integrity',
      'Process instrumentation ports and safe material charging access',
    ],
    image: mx1000Img,
    imageAlt: 'Illustrative industrial mixing vessel system case study',
  },
  {
    id: 'project-05',
    code: 'Project 05',
    title: 'Precision Component Manufacturing',
    industry: 'Engineering and OEM',
    challenge:
      'Producing components according to defined dimensional and material requirements.',
    concept:
      'A precision machining and inspection workflow concept.',
    considerations: [
      'Datum strategy, rigid workholding and thermal stability during cutting',
      'Tool-wear monitoring and staged dimensional inspection checkpoints',
      'Deburring, surface protection and batch traceability records',
    ],
    image: cncCloseupImg,
    imageAlt: 'Illustrative precision CNC component machining workflow case study',
  },
  {
    id: 'project-06',
    code: 'Project 06',
    title: 'Custom Packaging Automation',
    industry: 'Industrial Packaging',
    challenge:
      'Coordinating product movement and packaging operations.',
    concept:
      'An illustrative packaging station integrating suitable material handling and automation components.',
    considerations: [
      'Infeed pitch control and consistent orientation prior to sealing',
      'Quick-release format change parts for multiple pack sizes',
      'Sensor-based reject gating and operator HMI diagnostics',
    ],
    image: packagingImg,
    imageAlt: 'Illustrative custom packaging automation line case study',
  },
];
