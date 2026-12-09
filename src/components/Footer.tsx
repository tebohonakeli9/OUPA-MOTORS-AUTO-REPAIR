import React from 'react';
import { Phone } from 'lucide-react';
import { LOGO_IMAGE, SITE_CONFIG } from '../config/siteConfig';
import { WhatsAppIcon } from './ServiceIcons';

export function Footer() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}`;
  const hasOptionalSocials = Boolean(SITE_CONFIG.facebook || SITE_CONFIG.tiktok || SITE_CONFIG.email);

  return (
    <footer className="bg-[#0A0A0A] text-[#C9CCD1] border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div>
            <a href="#home" className="inline-block">
              <img
                src={LOGO_IMAGE}
                alt={SITE_CONFIG.businessFullName}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-14 w-auto object-contain"
              />
            </a>
            <p className="mt-3 text-sm text-[#C9CCD1] max-w-xs leading-relaxed">
              Motor vehicle maintenance and repair in Phuthaditjhaba, Free State.
            </p>
          </div>

          {/* Hours summary */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
              Opening Hours
            </h3>
            <ul className="space-y-1.5 text-sm">
              <li>Monday – Saturday: 08:00 – 17:00</li>
              <li>Sunday: 09:00 – 16:30</li>
              <li className="pt-1 text-white/80">{SITE_CONFIG.address}</li>
            </ul>
          </div>

          {/* Contact buttons */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
              Contact Us
            </h3>
            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 bg-[#161616] hover:bg-[#222222] text-white border border-white/15 text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#E10600]" aria-hidden="true" />
                <span>Call {SITE_CONFIG.phone}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#E10600] hover:bg-[#c40500] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp us</span>
              </a>
            </div>

            {hasOptionalSocials && (
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                {SITE_CONFIG.facebook && (
                  <a
                    href={SITE_CONFIG.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline"
                  >
                    Facebook
                  </a>
                )}
                {SITE_CONFIG.tiktok && (
                  <a
                    href={SITE_CONFIG.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline"
                  >
                    TikTok
                  </a>
                )}
                {SITE_CONFIG.email && (
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white underline">
                    {SITE_CONFIG.email}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/55">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.businessFullName}. All rights reserved.</p>
          <p className="font-light">{SITE_CONFIG.designerCredit}</p>
        </div>
      </div>
    </footer>
  );
}
