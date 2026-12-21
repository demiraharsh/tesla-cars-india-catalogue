import { MotionConfig } from 'motion/react';
import { ElectricSparks } from '@/components/MotionPrimitives';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ModelMarquee from '@/components/ModelMarquee';
import CatalogueSection from '@/components/CatalogueSection';
import CompareSection from '@/components/CompareSection';
import ChargingSection from '@/components/ChargingSection';
import FaqSection from '@/components/FaqSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative min-h-screen flex flex-col bg-[#111418] text-white">
        <ElectricSparks />
        <Navbar />
        <main className="relative z-10 flex-1">
          <HeroSection />
          <ModelMarquee />
          <CatalogueSection />
          <CompareSection />
          <ChargingSection />
          <FaqSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
