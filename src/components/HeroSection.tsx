import React from 'react';
import { HOME_BACKGROUND_IMAGE, SITE_CONFIG } from '../config/siteConfig';
import { WhatsAppIcon } from './ServiceIcons';

export function HeroSection() {
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsapp}`;

  return (
    <section
      id="home"
      className="relative w-full min-h-[78vh] sm:min-h-[82vh] flex items-center justify-center overflow-hidden bg-[#0A0A0A]"
    >
      {/* Natural-color background image with subtle zoom in/out animation and NO overlay/tint */}
      <img
        src={HOME_BACKGROUND_IMAGE}
        alt="Vehicles parked outside Oupa Motors Auto Repair in Phuthaditjhaba"
        className="hero-bg-zoom absolute inset-0 w-full h-full object-cover object-center"
        fetchPriority="high"
        decoding="async"
        referrerPolicy="no-referrer"
      />

      <div className="relative z-10 w-full px-4 sm:px-8 py-16 sm:py-24 flex justify-center">
        <div className="max-w-2xl text-center flex flex-col items-center">
          <p className="text-sm sm:text-base font-semibold text-white mb-3 hero-text-shadow">
            Car repair and maintenance in Phuthaditjhaba
          </p>

          <h1 className="font-display tracking-tight leading-[1.04] text-[2rem] sm:text-5xl md:text-6xl uppercase hero-text-shadow">
            <span className="block text-white">OUPA MOTORS</span>
            <span className="block text-[#E10600] mt-1">AUTO REPAIR</span>
          </h1>

          <p className="mt-4 sm:mt-5 text-base sm:text-lg font-medium text-white max-w-lg leading-relaxed hero-text-shadow">
            Engine service, brakes, shocks, electrical repairs and more.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#services"
              className="inline-flex items-center justify-center bg-[#E10600] hover:bg-[#c40500] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg shadow-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Our Services
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#0A0A0A]/80 hover:bg-[#0A0A0A] text-white border border-[#C9CCD1] font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
