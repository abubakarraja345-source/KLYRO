import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Integrations from './components/Integrations';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import DemoModal from './components/DemoModal';

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [initialModalTab, setInitialModalTab] = useState<'email' | 'whatsapp'>('email');

  const openDemoModal = (tab: 'email' | 'whatsapp' = 'email') => {
    setInitialModalTab(tab);
    setIsDemoModalOpen(true);
  };

  const closeDemoModal = () => {
    setIsDemoModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 flex flex-col font-sans selection:bg-lime-500 selection:text-black antialiased overflow-x-hidden">
      {/* Dynamic Header / Navigation */}
      <Navbar onOpenDemo={() => openDemoModal('email')} />

      {/* Main Page Sections */}
      <main className="flex-1">
        {/* Hero Banner with chat simulator */}
        <Hero onOpenDemo={() => openDemoModal('email')} />

        {/* Brand Mission Values */}
        <Mission />

        {/* Integration Sync bar */}
        <Integrations />

        {/* Features Details */}
        <Features />

        {/* Onboarding Timeline */}
        <HowItWorks />

        {/* Efficiency Indicators */}
        <Stats />

        {/* Social Proof & Testimonials */}
        <Testimonials />

        {/* Accordion FAQs */}
        <FAQ />

        {/* Final Page Conversion CTA */}
        <CTA onOpenDemo={() => openDemoModal('email')} />
      </main>

      {/* Structured Footer */}
      <Footer />

      {/* Multi-channel (Email & WhatsApp) Demo Booking Modal */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={closeDemoModal}
        initialType={initialModalTab}
      />
    </div>
  );
}
