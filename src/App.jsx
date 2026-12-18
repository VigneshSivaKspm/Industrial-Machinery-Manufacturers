import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import CapabilityStrip from './sections/CapabilityStrip';
import MachineryCatalogue from './sections/MachineryCatalogue';
import IndustriesServed from './sections/IndustriesServed';
import CustomEngineering from './sections/CustomEngineering';
import Infrastructure from './sections/Infrastructure';
import PrecisionEngineering from './sections/PrecisionEngineering';
import ManufacturingProcess from './sections/ManufacturingProcess';
import AutomationSolutions from './sections/AutomationSolutions';
import MachineryComparison from './sections/MachineryComparison';
import QualityAssurance from './sections/QualityAssurance';
import About from './sections/About';
import ManufacturingCapabilities from './sections/ManufacturingCapabilities';
import EngineeringProjects from './sections/EngineeringProjects';
import Installation from './sections/Installation';
import TechnicalSupport from './sections/TechnicalSupport';
import Team from './sections/Team';
import Gallery from './sections/Gallery';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import ConversionBanner from './sections/ConversionBanner';
import Contact from './sections/Contact';

export default function App() {
  const [externalSelectedMachine, setExternalSelectedMachine] = useState(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
      duration: 850,
      easing: 'ease-out-cubic',
      once: true,
      offset: 70,
      mirror: false,
      disable: prefersReduced,
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7F9] text-[#18212A]">
      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <CapabilityStrip />
        <MachineryCatalogue
          selectedMachineExternal={externalSelectedMachine}
          onClearExternalMachine={() => setExternalSelectedMachine(null)}
        />
        <IndustriesServed />
        <CustomEngineering />
        <Infrastructure />
        <PrecisionEngineering />
        <ManufacturingProcess />
        <AutomationSolutions />
        <MachineryComparison
          onInspectModel={(machine) => setExternalSelectedMachine(machine)}
        />
        <QualityAssurance />
        <About />
        <ManufacturingCapabilities />
        <EngineeringProjects />
        <Installation />
        <TechnicalSupport />
        <Team />
        <Gallery />
        <Testimonials />
        <FAQ />
        <ConversionBanner />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
