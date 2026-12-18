import heroImg from '../assets/infrastructure/hero-factory.jpg';
import oemImg from '../assets/industries/oem-engineering.jpg';
import cnc850Img from '../assets/cnc/cnc-850.jpg';
import dispatchImg from '../assets/gallery/dispatch-boxes.jpg';
import cncCloseupImg from '../assets/manufacturing/cnc-closeup.jpg';
import weldingImg from '../assets/machinery/fb-200.jpg';
import controlImg from '../assets/automation/control-panel.jpg';
import cmmImg from '../assets/quality/cmm-inspection.png';
import riggingImg from '../assets/services/installation-rigging.jpg';
import maintenanceImg from '../assets/services/workshop-maintenance.jpg';

export const MANUFACTURING_PROCESS_STAGES = [
  {
    stage: '01',
    title: 'Requirement Analysis',
    description:
      'Understand intended machinery application, production requirements, material characteristics and operational constraints.',
    image: oemImg,
    imageAlt: 'Illustrative engineering requirement review in a fabrication workspace',
  },
  {
    stage: '02',
    title: 'Concept Development',
    description:
      'Explore suitable machinery configurations, mechanical concepts and integration requirements.',
    image: heroImg,
    imageAlt: 'Illustrative conceptual industrial machinery architecture',
  },
  {
    stage: '03',
    title: 'Engineering Design',
    description:
      'Present the conceptual development of mechanical layouts, component selection and technical documentation.',
    image: cnc850Img,
    imageAlt: 'Illustrative precision machine assembly design context',
  },
  {
    stage: '04',
    title: 'Material and Component Planning',
    description:
      'Identify suitable material categories, components and manufacturing requirements.',
    image: dispatchImg,
    imageAlt: 'Illustrative organised material and component staging',
  },
  {
    stage: '05',
    title: 'Fabrication and Machining',
    description:
      'Showcase the manufacturing of illustrative machine structures and precision components.',
    image: cncCloseupImg,
    imageAlt: 'Illustrative precision CNC component machining operation',
  },
  {
    stage: '06',
    title: 'Mechanical Assembly',
    description:
      'Present component assembly and machinery integration concepts.',
    image: weldingImg,
    imageAlt: 'Illustrative mechanical and structural assembly cell',
  },
  {
    stage: '07',
    title: 'Electrical and Automation Integration',
    description:
      'Showcase suitable control-system, electrical and automation integration concepts.',
    image: controlImg,
    imageAlt: 'Illustrative industrial operator control panel integration',
  },
  {
    stage: '08',
    title: 'Inspection and Testing',
    description:
      'Present structured dimensional, functional and application-specific verification concepts.',
    image: cmmImg,
    imageAlt: 'Illustrative coordinate measurement dimensional inspection',
  },
  {
    stage: '09',
    title: 'Dispatch and Commissioning',
    description:
      'Demonstrate machinery preparation, installation planning and commissioning support.',
    image: riggingImg,
    imageAlt: 'Illustrative overhead lifting and equipment positioning',
  },
  {
    stage: '10',
    title: 'Lifecycle Support',
    description:
      'Present maintenance guidance, replacement parts and ongoing technical support concepts.',
    image: maintenanceImg,
    imageAlt: 'Illustrative robotics and machinery lifecycle engineering support',
  },
];
