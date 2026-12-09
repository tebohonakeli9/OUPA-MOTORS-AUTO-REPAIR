import React, { useState } from 'react';
import { Check, Wrench } from 'lucide-react';
import { ABOUT_LOCATION_IMAGE, WHY_CHOOSE_US_FACTS } from '../config/siteConfig';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="bg-white py-16 sm:py-24 px-4 sm:px-6 reveal-section">
      <div className="max-w-6xl mx-auto">
        <div className="w-12 h-1 bg-[#E10600] rounded-full mb-4" aria-hidden="true" />
        <h2 className="font-display text-3xl sm:text-4xl text-[#111111] tracking-tight text-balance">
          About Oupa Motors
        </h2>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left column: Description & CTA */}
          <div className="lg:col-span-6">
            <p className="text-base sm:text-lg text-[#2D2D2D] leading-relaxed max-w-prose">
              Oupa Motors is an auto repair shop in Phuthaditjhaba, Free State, specialising in the
              maintenance and repair of motor vehicles.
            </p>

            <div className="mt-6">
              <a
                href="#services"
                className="inline-flex items-center justify-center bg-[#E10600] hover:bg-[#c40500] text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
              >
                See our services
              </a>
            </div>
          </div>

          {/* Right column: Why choose us? checklist */}
          <div className="lg:col-span-6 bg-[#F4F5F7] rounded-2xl p-6 sm:p-7 border border-black/5">
            <h3 className="font-display text-xl text-[#111111] mb-4">
              Why choose us?
            </h3>
            <ul className="space-y-3.5">
              {WHY_CHOOSE_US_FACTS.map((fact) => (
                <li key={fact} className="flex items-start gap-3 text-[#111111]">
                  <span
                    className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#E10600]/10 text-[#E10600] shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                  </span>
                  <span className="text-sm sm:text-base font-medium leading-snug">{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Wide rounded frame below text and list */}
        <div className="mt-10 sm:mt-12 rounded-2xl overflow-hidden shadow-md border border-black/5 bg-[#F4F5F7]">
          {!imgError ? (
            <img
              src={ABOUT_LOCATION_IMAGE}
              alt="Customer vehicles parked at Oupa Motors in Phuthaditjhaba, Free State"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-[260px] sm:h-[400px] lg:h-[480px] object-cover object-center"
            />
          ) : (
            <div className="w-full h-[260px] sm:h-[400px] flex flex-col items-center justify-center text-[#555555] gap-2">
              <Wrench className="w-8 h-8 text-[#E10600]" aria-hidden="true" />
              <p className="text-sm font-medium">Oupa Motors, Phuthaditjhaba</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
