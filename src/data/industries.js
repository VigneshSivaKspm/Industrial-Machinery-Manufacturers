import automotiveImg from '../assets/industries/automotive.jpg';
import textileImg from '../assets/industries/textile.jpg';
import foodImg from '../assets/industries/food-processing.jpg';
import metalImg from '../assets/industries/metal-fabrication.jpg';
import packagingImg from '../assets/industries/packaging-fmcg.jpg';
import warehousingImg from '../assets/industries/warehousing-logistics.jpg';
import oemImg from '../assets/industries/oem-engineering.jpg';
import chemicalImg from '../assets/industries/chemical-process.jpg';

export const INDUSTRIES_DATA = [
  {
    id: 'automotive',
    name: 'Automotive and Auto Components',
    code: 'IND-01',
    description:
      'Explore machinery concepts supporting automotive component manufacturing, assembly and suitable production operations.',
    equipmentCategories: [
      'Hydraulic presses',
      'Precision machining equipment',
      'Assembly fixtures',
      'Material handling systems',
      'Special purpose machinery',
    ],
    applicationFocus:
      'Supports repeatable bracket forming, powertrain component machining, sub-assembly fixturing and inter-cell part transfer.',
    image: automotiveImg,
    imageAlt:
      'Illustrative automotive component manufacturing and robotic assembly facility',
  },
  {
    id: 'textile',
    name: 'Textile Manufacturing',
    code: 'IND-02',
    description:
      'Discover engineering concepts relevant to textile manufacturing environments and material movement requirements.',
    equipmentCategories: [
      'Material handling conveyors',
      'Industrial processing equipment',
      'Automation systems',
      'Custom production machinery',
    ],
    applicationFocus:
      'Configured around continuous roll handling, bundle transfer, tension-controlled movement and finishing line integration.',
    image: textileImg,
    imageAlt:
      'Illustrative textile manufacturing conveyor and garment movement line',
  },
  {
    id: 'food-processing',
    name: 'Food Processing',
    code: 'IND-03',
    description:
      'Explore application-specific machinery concepts for food processing and packaging environments, subject to appropriate hygienic design requirements.',
    equipmentCategories: [
      'Industrial mixers',
      'Processing equipment',
      'Packaging machinery',
      'Suitable conveyor systems',
    ],
    applicationFocus:
      'Emphasises stainless contact surfaces, cleanability, washdown compatibility and repeatable portioning workflows.',
    image: foodImg,
    imageAlt:
      'Illustrative hygienic food processing and stainless steel packaging line',
  },
  {
    id: 'metal-fabrication',
    name: 'Metal Fabrication',
    code: 'IND-04',
    description:
      'Discover equipment categories supporting suitable metal forming, bending, machining and fabrication operations.',
    equipmentCategories: [
      'Hydraulic presses',
      'Press brakes',
      'CNC machining equipment',
      'Fabrication systems',
    ],
    applicationFocus:
      'Built around heavy structural frames, sheet-metal bending accuracy, weldment fixtures and post-weld machining.',
    image: metalImg,
    imageAlt:
      'Illustrative metal fabrication workshop with industrial welding equipment',
  },
  {
    id: 'packaging-fmcg',
    name: 'Packaging and FMCG',
    code: 'IND-05',
    description:
      'Explore machinery concepts designed around product movement, packaging and production line integration.',
    equipmentCategories: [
      'Packaging machinery',
      'Conveyor systems',
      'Automated assembly stations',
      'Material handling equipment',
    ],
    applicationFocus:
      'Coordinates high-cadence product indexing, carton handling, inline inspection and end-of-line accumulation.',
    image: packagingImg,
    imageAlt:
      'Illustrative high-speed packaging and bottling conveyor production line',
  },
  {
    id: 'warehousing-logistics',
    name: 'Warehousing and Logistics',
    code: 'IND-06',
    description:
      'Discover equipment concepts supporting material movement and organised industrial logistics.',
    equipmentCategories: [
      'Conveyor systems',
      'Material handling equipment',
      'Lifting systems',
      'Industrial automation',
    ],
    applicationFocus:
      'Supports organised dispatch staging, overhead bay lifting, pallet transfer and dockside material flow.',
    image: warehousingImg,
    imageAlt:
      'Illustrative modern industrial warehouse and logistics storage interior',
  },
  {
    id: 'engineering-oem',
    name: 'Engineering and OEM Manufacturing',
    code: 'IND-07',
    description:
      'Explore configurable engineering solutions designed around application-specific manufacturing requirements.',
    equipmentCategories: [
      'Custom machinery',
      'Precision components',
      'Industrial fixtures',
      'Assembly systems',
      'Special purpose machines',
    ],
    applicationFocus:
      'Addresses bespoke OEM sub-assemblies, dedicated test rigs, precision workholding and custom cycle automation.',
    image: oemImg,
    imageAlt:
      'Illustrative OEM precision CNC fabrication equipment in an engineering facility',
  },
  {
    id: 'chemical-process',
    name: 'Chemical and Process Industries',
    code: 'IND-08',
    description:
      'Present application-specific equipment concepts requiring suitable material selection, process assessment and applicable safety compliance.',
    equipmentCategories: [
      'Mixing equipment',
      'Material handling systems',
      'Process equipment',
      'Custom engineering concepts',
    ],
    applicationFocus:
      'Prioritises corrosion-resistant alloy selection, sealed bulk feeding, agitation control and statutory safety engineering.',
    image: chemicalImg,
    imageAlt:
      'Illustrative industrial agitated process reactor and drive motor assembly',
  },
];
