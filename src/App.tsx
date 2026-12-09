import React, { useState } from 'react';
import { SERVICES } from './config/siteConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].name);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookService = (serviceName: string) => {
    setSelectedService(serviceName);
    scrollToContact();
    // Focus booking name input gently after scrolling
    window.setTimeout(() => {
      const nameInput = document.getElementById('booking-name');
      nameInput?.focus({ preventScroll: true });
    }, 350);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Navbar onBookClick={scrollToContact} />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection onBookService={handleBookService} />
        <ContactSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
