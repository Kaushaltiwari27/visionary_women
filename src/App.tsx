import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandIntro } from './components/BrandIntro';
import { VisionMission } from './components/VisionMission';
import { ServicesShowcase } from './components/ServicesShowcase';
import { CoursesSection } from './components/CoursesSection';
import { WomenEmpowerment } from './components/WomenEmpowerment';
import { MeetOurTeam } from './components/MeetOurTeam';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { VisionaryChatbot } from './components/VisionaryChatbot';
import { SkillBridgePopup } from './components/SkillBridgePopup';
import { NewBatchChatPopup } from './components/NewBatchChatPopup';
import { BatchRegistrationModal } from './components/BatchRegistrationModal';
import { CustomCursor } from './components/CustomCursor';

export function App() {
  const [contactMode, setContactMode] = useState<string>('business');
  const [selectedServiceForInquiry, setSelectedServiceForInquiry] = useState<string>('');
  const [contactTriggerKey, setContactTriggerKey] = useState<number>(0);
  const [isBatchScannerOpen, setIsBatchScannerOpen] = useState<boolean>(false);

  const handleOpenContact = (mode: string = 'business', serviceTitle: string = '') => {
    setContactMode(mode);
    setSelectedServiceForInquiry(serviceTitle);
    setContactTriggerKey((k) => k + 1);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-brand-text font-sans antialiased overflow-x-clip">
      {/* Interactive Custom Cursor & Scroll Progress */}
      <CustomCursor />

      {/* Skip to main content for keyboard/screen-reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-brand-navy focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Navigation */}
      <Navbar onOpenContact={handleOpenContact} />

      {/* Main Content */}
      <main id="main-content">
        {/* Hero */}
        <Hero onOpenContact={handleOpenContact} />

        {/* About — Brand Introduction */}
        <BrandIntro onOpenContact={handleOpenContact} />

        {/* Vision & Mission */}
        <VisionMission />

        {/* Services */}
        <ServicesShowcase onOpenContact={handleOpenContact} />

        {/* Courses */}
        <CoursesSection
          onOpenContact={handleOpenContact}
          onOpenBatchScanner={() => setIsBatchScannerOpen(true)}
        />

        {/* For Women Professionals */}
        <WomenEmpowerment onOpenContact={handleOpenContact} />

        {/* Gallery */}
        <GallerySection />

        {/* Meet Our Team */}
        <MeetOurTeam />

        {/* Google Reviews */}
        <ReviewsSection />

        {/* FAQ & Comparison (AEO / GEO) */}
        <FaqSection />

        {/* Contact */}
        <ContactSection
          initialMode={contactMode}
          initialService={selectedServiceForInquiry}
          triggerKey={contactTriggerKey}
        />
      </main>

      {/* Footer */}
      <Footer onOpenContact={handleOpenContact} />

      {/* AI Chatbot Floating Button & Drawer */}
      <VisionaryChatbot onOpenContact={handleOpenContact} />

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />

      {/* New Batch Chat Popup (Active until Dec 29, 2026) */}
      <NewBatchChatPopup onOpenScanner={() => setIsBatchScannerOpen(true)} />

      {/* Registration QR Scanner Modal */}
      <BatchRegistrationModal
        isOpen={isBatchScannerOpen}
        onClose={() => setIsBatchScannerOpen(false)}
        onOpenContact={handleOpenContact}
      />

      {/* SkillBridge 50% Discount Popup (appears after 10 seconds) */}
      <SkillBridgePopup />
    </div>
  );
}

export default App;
