import hp100Img from '../assets/hydraulic/hp-100.jpg';
import pb160Img from '../assets/hydraulic/pb-160.png';
import cnc850Img from '../assets/cnc/cnc-850.jpg';
import cv500Img from '../assets/machinery/cv-500.jpg';
import mx1000Img from '../assets/machinery/mx-1000.jpg';
import pk40Img from '../assets/machinery/pk-40.jpg';
import sc250Img from '../assets/machinery/sc-250.jpg';
import cr5Img from '../assets/machinery/cr-5.jpg';
import fb200Img from '../assets/machinery/fb-200.jpg';
import au01Img from '../assets/automation/au-01.jpg';
import wt500Img from '../assets/machinery/wt-500.jpg';
import spmXImg from '../assets/machinery/spm-x.jpg';

export const MACHINERY_CATEGORIES = [
  'All Machinery',
  'Hydraulic Equipment',
  'CNC & Precision Machinery',
  'Material Handling',
  'Processing Equipment',
  'Packaging Machinery',
  'Automation',
  'Special Purpose Machines',
];

export const MACHINERY_CATALOGUE = [
  {
    id: 'hp-100',
    model: 'LEO Industrial HP-100',
    modelShort: 'HP-100',
    name: 'Hydraulic Press',
    category: 'Hydraulic Equipment',
    filterCategory: 'Hydraulic Equipment',
    illustrativeSpec: '100-tonne nominal press capacity',
    intendedApplicationShort: 'Forming, pressing & assembly',
    intendedApplication:
      'Intended for suitable metal forming, stamping, deep drawing, straightening and mechanical sub-assembly pressing operations.',
    description:
      'An illustrative industrial hydraulic press concept intended for suitable forming, pressing and assembly applications.',
    featured: true,
    image: hp100Img,
    imageAlt:
      'Illustrative industrial hydraulic press equipment in a manufacturing workshop',
    specifications: [
      { label: 'Nominal Press Capacity (Illustrative)', value: '100 tonnes' },
      { label: 'Illustrative Ram Stroke', value: '350 mm' },
      { label: 'Illustrative Bolster Dimensions', value: '800 × 600 mm' },
      { label: 'Illustrative Drive Rating', value: '11 kW hydraulic power pack' },
      { label: 'Frame Architecture', value: 'H-frame welded steel concept' },
      { label: 'Control Concept', value: 'Application-specific PLC / safety interlocks' },
    ],
    configurationConsiderations: [
      'Material thickness, yield strength and forming force profile',
      'Daylight opening, shut height and tooling mounting pattern',
      'Part loading method, light-curtain guarding and safety compliance',
      'Duty cycle, oil cooling capacity and electrical utility supply',
    ],
  },
  {
    id: 'pb-160',
    model: 'LEO Industrial PB-160',
    modelShort: 'PB-160',
    name: 'Hydraulic Press Brake',
    category: 'Hydraulic Equipment',
    filterCategory: 'Hydraulic Equipment',
    illustrativeSpec: '160-tonne nominal capacity',
    intendedApplicationShort: 'Sheet-metal bending',
    intendedApplication:
      'Intended for repeatable sheet-metal and plate bending across fabrication workshops and industrial enclosure production.',
    description:
      'A sheet-metal bending equipment concept designed around application-specific tooling and material requirements.',
    featured: false,
    image: pb160Img,
    imageAlt:
      'Illustrative CNC hydraulic press brake equipment for sheet-metal bending',
    specifications: [
      { label: 'Nominal Bending Capacity (Illustrative)', value: '160 tonnes' },
      { label: 'Illustrative Bending Length', value: '3,200 mm' },
      { label: 'Backgauge Concept', value: 'Multi-axis servo positioning (illustrative)' },
      { label: 'Tooling Interface', value: 'Application-specific punch & die clamping' },
      { label: 'Safety Concept', value: 'Optical laser guarding & two-hand control' },
    ],
    configurationConsiderations: [
      'Sheet metal grade, maximum plate thickness and bend radius',
      'Required V-die opening widths and flange clearance',
      'CNC crowning compensation for longer bend lengths',
      'Sheet support arms and operator ergonomics',
    ],
  },
  {
    id: 'cnc-850',
    model: 'LEO Industrial CNC-850',
    modelShort: 'CNC-850',
    name: 'CNC Machining Centre',
    category: 'CNC & Precision Machinery',
    filterCategory: 'CNC & Precision Machinery',
    illustrativeSpec: '850mm illustrative X-axis travel',
    intendedApplicationShort: 'Precision metal machining',
    intendedApplication:
      'Intended for multi-operation milling, drilling, boring and contouring of ferrous and non-ferrous industrial components.',
    description:
      'A precision machining equipment concept for suitable metal component manufacturing and production operations.',
    featured: false,
    image: cnc850Img,
    imageAlt:
      'Illustrative vertical CNC machining centre in an industrial facility',
    specifications: [
      { label: 'Illustrative X-Axis Travel', value: '850 mm' },
      { label: 'Illustrative Y / Z Travel', value: '500 × 520 mm' },
      { label: 'Spindle Concept', value: 'Direct-drive or belt-driven (illustrative)' },
      { label: 'Tool Magazine Concept', value: '24-station ATC (illustrative)' },
      { label: 'Enclosure', value: 'Full splash guard with chip evacuation concept' },
    ],
    configurationConsiderations: [
      'Workpiece envelope, fixture weight and clamping rigidity',
      'Spindle torque vs RPM curve for target alloy families',
      'Through-spindle coolant and chip conveyor selection',
      'Tool-setting probes and part-inspection integration',
    ],
  },
  {
    id: 'cv-500',
    model: 'LEO Industrial CV-500',
    modelShort: 'CV-500',
    name: 'Belt Conveyor System',
    category: 'Material Handling',
    filterCategory: 'Material Handling',
    illustrativeSpec: '500mm belt width',
    intendedApplicationShort: 'Line & warehouse transfer',
    intendedApplication:
      'Intended for continuous inter-station part transfer, inspection lines, packaging feeds and warehouse logistics routing.',
    description:
      'A material movement concept designed around industrial production lines, packaging operations and warehouse applications.',
    featured: false,
    image: cv500Img,
    imageAlt:
      'Illustrative industrial horizontal belt conveyor system in a factory',
    specifications: [
      { label: 'Illustrative Belt Width', value: '500 mm' },
      { label: 'Frame Material Concept', value: 'Powder-coated MS or SS 304 option' },
      { label: 'Drive Configuration', value: 'Geared motor with VFD speed control concept' },
      { label: 'Belt Media Options', value: 'PVC, PU or modular belt (application-dependent)' },
    ],
    configurationConsiderations: [
      'Unit load weight, product footprint and surface friction',
      'Line elevation, incline angle and transfer gap limits',
      'Washdown or food-grade material specifications where required',
      'Sensor integration for accumulation and diverter gates',
    ],
  },
  {
    id: 'mx-1000',
    model: 'LEO Industrial MX-1000',
    modelShort: 'MX-1000',
    name: 'Industrial Mixing Machine',
    category: 'Processing Equipment',
    filterCategory: 'Processing Equipment',
    illustrativeSpec: '1,000-litre vessel capacity',
    intendedApplicationShort: 'Industrial batch processing',
    intendedApplication:
      'Intended for controlled blending, dispersion and homogenisation of viscous, liquid or slurry process media.',
    description:
      'A mixing equipment concept intended for application-specific industrial material processing.',
    featured: false,
    image: mx1000Img,
    imageAlt:
      'Illustrative stainless steel industrial mixing vessel in a processing plant',
    specifications: [
      { label: 'Illustrative Vessel Capacity', value: '1,000 litres' },
      { label: 'Wetted Contact Concept', value: 'Stainless steel grade by process chemistry' },
      { label: 'Agitator Concept', value: 'Anchor / turbine / high-shear impeller' },
      { label: 'Jacket Option', value: 'Heating or cooling thermal jacket concept' },
    ],
    configurationConsiderations: [
      'Media viscosity, specific gravity and chemical compatibility',
      'Required shear rate, mixing cycle time and temperature range',
      'Clean-in-place (CIP) access and sealing arrangement',
      'Batch weighing load cells and discharge valve sizing',
    ],
  },
  {
    id: 'pk-40',
    model: 'LEO Industrial PK-40',
    modelShort: 'PK-40',
    name: 'Packaging Machine',
    category: 'Packaging Machinery',
    filterCategory: 'Packaging Machinery',
    illustrativeSpec: 'Illustrative 40 packs/minute',
    intendedApplicationShort: 'Automated product packaging',
    intendedApplication:
      'Intended for repeatable primary or secondary packaging workflows integrated with upstream filling and downstream palletising.',
    description:
      'An illustrative packaging automation concept for suitable production and packaging environments.',
    featured: false,
    image: pk40Img,
    imageAlt:
      'Illustrative automated industrial packaging machinery on a production line',
    specifications: [
      { label: 'Illustrative Output Rate', value: '40 packs / minute (product-dependent)' },
      { label: 'Dosing / Infeed Concept', value: 'Servo-synchronised indexing conveyor' },
      { label: 'HMI Interface', value: 'Recipe-selectable operator touchscreen concept' },
      { label: 'Frame Concept', value: 'Brushed stainless or industrial coated steel' },
    ],
    configurationConsiderations: [
      'Packaging film/carton dimensions and changeover frequency',
      'Product fragility, hygiene class and seal integrity checks',
      'Batch coding, checkweighing and reject diverter integration',
      'Compressed air and power utility availability',
    ],
  },
  {
    id: 'sc-250',
    model: 'LEO Industrial SC-250',
    modelShort: 'SC-250',
    name: 'Screw Conveyor',
    category: 'Material Handling',
    filterCategory: 'Material Handling',
    illustrativeSpec: '250mm screw diameter',
    intendedApplicationShort: 'Bulk powder & granule transfer',
    intendedApplication:
      'Intended for enclosed horizontal or inclined transfer of powders, granules and free-flowing bulk industrial solids.',
    description:
      'A bulk material handling concept designed around compatible materials and process requirements.',
    featured: false,
    image: sc250Img,
    imageAlt:
      'Illustrative industrial auger screw conveyor shaft and housing',
    specifications: [
      { label: 'Illustrative Screw Diameter', value: '250 mm' },
      { label: 'Flighting Concept', value: 'Uniform or variable pitch helical auger' },
      { label: 'Trough Enclosure', value: 'U-trough or tubular dust-sealed housing' },
      { label: 'Drive Unit', value: 'Shaft-mounted helical gearmotor concept' },
    ],
    configurationConsiderations: [
      'Bulk density, particle size, moisture and abrasiveness',
      'Incline angle and required volumetric feed rate',
      'Hanger bearing material and cleanout hatch placement',
      'Hopper bridging prevention and level-sensor interlocks',
    ],
  },
  {
    id: 'cr-5',
    model: 'LEO Industrial CR-5',
    modelShort: 'CR-5',
    name: 'Material Handling Crane',
    category: 'Material Handling',
    filterCategory: 'Material Handling',
    illustrativeSpec: '5-tonne nominal rated capacity',
    intendedApplicationShort: 'Heavy bay lifting & positioning',
    intendedApplication:
      'Intended for overhead load handling across fabrication bays, machine shops and heavy equipment assembly zones.',
    description:
      'An illustrative lifting equipment concept requiring application-specific engineering, structural assessment and appropriate safety compliance.',
    featured: false,
    image: cr5Img,
    imageAlt:
      'Illustrative industrial overhead bridge crane inside a manufacturing bay',
    specifications: [
      { label: 'Nominal Rated Capacity (Illustrative)', value: '5 tonnes' },
      { label: 'Configuration Concept', value: 'Single-girder EOT / gantry concept' },
      { label: 'Hoist Motion', value: 'Dual-speed / VFD controlled trolley & hoist' },
      { label: 'Safety Devices', value: 'Limit switches, overload & anti-collision concepts' },
    ],
    configurationConsiderations: [
      'Building structural column capacity and runway beam span',
      'Hook lift height, bay clearance and duty classification',
      'Pendant vs wireless radio remote control ergonomics',
      'Mandatory statutory load testing and periodic inspection',
    ],
  },
  {
    id: 'fb-200',
    model: 'LEO Industrial FB-200',
    modelShort: 'FB-200',
    name: 'Industrial Fabrication System',
    category: 'CNC & Precision Machinery',
    filterCategory: 'CNC & Precision Machinery',
    illustrativeSpec: 'Application-specific configuration',
    intendedApplicationShort: 'Structural welding & cell work',
    intendedApplication:
      'Intended for repeatable industrial joining, fixture clamping and automated structural sub-assembly fabrication.',
    description:
      'A configurable fabrication equipment concept for suitable industrial manufacturing operations.',
    featured: false,
    image: fb200Img,
    imageAlt:
      'Illustrative automated industrial fabrication and welding system cell',
    specifications: [
      { label: 'Configuration', value: 'Application-specific cell architecture' },
      { label: 'Workholding Concept', value: 'Pneumatic / hydraulic indexing jigs' },
      { label: 'Extraction & Safety', value: 'Fume extraction & light-guarded enclosure' },
      { label: 'Process Compatibility', value: 'Configured to base alloy & joint geometry' },
    ],
    configurationConsiderations: [
      'Part dimensional tolerances and weld distortion control',
      'Fume extraction airflow and arc-flash shielding panels',
      'Fixture changeover repeatability across part families',
      'Operator loading height and cycle-time targets',
    ],
  },
  {
    id: 'au-01',
    model: 'LEO Industrial AU-01',
    modelShort: 'AU-01',
    name: 'Automated Assembly Station',
    category: 'Automation',
    filterCategory: 'Automation',
    illustrativeSpec: 'Custom process configuration',
    intendedApplicationShort: 'Multi-step automated assembly',
    intendedApplication:
      'Intended for coordinated component feeding, precision fastening, press-fit insertion and in-line sensor verification.',
    description:
      'An automation concept combining mechanical fixtures, process sequencing and suitable control-system architecture.',
    featured: false,
    image: au01Img,
    imageAlt:
      'Illustrative automated robotic industrial assembly station demonstration',
    specifications: [
      { label: 'Configuration', value: 'Custom process configuration' },
      { label: 'Control Concept', value: 'PLC sequencer + touchscreen HMI panel' },
      { label: 'Verification Concept', value: 'Presence, torque or vision sensor gates' },
      { label: 'Safety Enclosure', value: 'Interlocked polycarbonate perimeter guarding' },
    ],
    configurationConsiderations: [
      'Sub-component presentation consistency and feeder orientation',
      'Pokayoke (error-proofing) verification criteria per station',
      'Cycle time balance against upstream/downstream machinery',
      'Maintenance access and fault diagnostics display',
    ],
  },
  {
    id: 'wt-500',
    model: 'LEO Industrial WT-500',
    modelShort: 'WT-500',
    name: 'Industrial Water Treatment Unit',
    category: 'Processing Equipment',
    filterCategory: 'Processing Equipment',
    illustrativeSpec: '500 LPH illustrative capacity',
    intendedApplicationShort: 'Process water conditioning',
    intendedApplication:
      'Intended for skid-mounted industrial filtration and process water conditioning tailored to feed-water parameters.',
    description:
      'An illustrative industrial water treatment equipment concept configured according to source-water quality and process requirements.',
    featured: false,
    image: wt500Img,
    imageAlt:
      'Illustrative skid-mounted industrial water treatment filtration unit',
    specifications: [
      { label: 'Illustrative Flow Capacity', value: '500 LPH (source-dependent)' },
      { label: 'Skid Architecture', value: 'Modular stainless steel frame & manifold' },
      { label: 'Instrumentation Concept', value: 'Pressure, flow & conductivity gauges' },
      { label: 'Filtration Stages', value: 'Configured to raw-water analysis' },
    ],
    configurationConsiderations: [
      'Detailed raw-water chemical and turbidity analysis',
      'Target treated water specification for downstream machinery',
      'Backwash frequency, reject handling and chemical dosing space',
      'Accessibility for filter cartridge and membrane servicing',
    ],
  },
  {
    id: 'spm-x',
    model: 'LEO Industrial SPM-X',
    modelShort: 'SPM-X',
    name: 'Special Purpose Machine',
    category: 'Special Purpose Machines',
    filterCategory: 'Special Purpose Machines',
    illustrativeSpec: 'Application-specific engineering',
    intendedApplicationShort: 'Dedicated production operations',
    intendedApplication:
      'Intended for unique manufacturing workflows where standard off-the-shelf equipment cannot satisfy process geometry or cycle needs.',
    description:
      'A custom machinery development concept intended to address application-specific manufacturing requirements.',
    featured: false,
    image: spmXImg,
    imageAlt:
      'Illustrative special purpose industrial machine with automated tooling system',
    specifications: [
      { label: 'Engineering Scope', value: 'Application-specific engineering' },
      { label: 'Architecture', value: 'Rotary indexing, linear transfer or dedicated cell' },
      { label: 'Actuation Mix', value: 'Hydraulic, pneumatic & servo integration' },
      { label: 'Documentation Concept', value: 'GA layouts, schematics & maintenance guide' },
    ],
    configurationConsiderations: [
      'Clear definition of input raw state and target finished output',
      'Sample component trials and dimensional tolerance stack-up',
      'Available floor footprint, crane access and plant utilities',
      'Spare parts standardisation and operator safety ergonomics',
    ],
  },
];
