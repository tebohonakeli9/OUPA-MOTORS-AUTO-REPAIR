import React, { useEffect, useRef, useState } from 'react';
import { Accessibility, Banknote, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { OPENING_HOURS, SERVICES, SITE_CONFIG } from '../config/siteConfig';
import {
  buildWhatsAppBookingUrl,
  getJohannesburgStatus,
  validateBookingForm,
  type BookingFormErrors,
} from '../utils/shopHelpers';
import { WhatsAppIcon } from './ServiceIcons';

interface ContactSectionProps {
  selectedService: string;
  onSelectService: (service: string) => void;
}

export function ContactSection({ selectedService, onSelectService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDay, setPreferredDay] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [statusNow, setStatusNow] = useState(() => getJohannesburgStatus());
  const waLauncherRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStatusNow(getJohannesburgStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const values = {
      name,
      phone,
      service: selectedService,
      preferredDay,
      message,
    };

    const validationErrors = validateBookingForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const url = buildWhatsAppBookingUrl(SITE_CONFIG.whatsapp, values);
    setSubmittedUrl(url);

    // Trigger anchor navigation cleanly without using window.open
    requestAnimationFrame(() => {
      waLauncherRef.current?.click();
    });
  };

  const whatsappDirectUrl = `https://wa.me/${SITE_CONFIG.whatsapp}`;
  const hasOptionalSocials = Boolean(SITE_CONFIG.facebook || SITE_CONFIG.tiktok || SITE_CONFIG.email);

  return (
    <section id="contact" className="bg-white py-16 sm:py-24 px-4 sm:px-6 reveal-section">
      <div className="max-w-6xl mx-auto">
        <div className="w-12 h-1 bg-[#E10600] rounded-full mb-4" aria-hidden="true" />
        <h2 className="font-display text-3xl sm:text-4xl text-[#111111] tracking-tight text-balance">
          Find us and book
        </h2>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Booking Form */}
          <div className="lg:col-span-6 bg-[#F4F5F7] rounded-2xl p-6 sm:p-8 border border-black/6 shadow-xs">
            <h3 className="font-display text-xl sm:text-2xl text-[#111111]">
              Book a Service
            </h3>
            <p className="mt-1 text-sm text-[#444444]">
              Fill in your details and send your booking straight to WhatsApp.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="booking-name" className="block text-sm font-semibold text-[#111111] mb-1.5">
                  Name <span className="text-[#E10600]">*</span>
                </label>
                <input
                  id="booking-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'booking-name-error' : undefined}
                  className="w-full rounded-lg bg-white border border-black/15 px-3.5 py-2.5 text-sm sm:text-base text-[#111111] placeholder:text-[#777777] focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                />
                {errors.name && (
                  <p id="booking-name-error" role="alert" className="mt-1 text-xs font-medium text-[#E10600]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="booking-phone" className="block text-sm font-semibold text-[#111111] mb-1.5">
                  Phone number <span className="text-[#E10600]">*</span>
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="e.g. 073 393 8527"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                  className="w-full rounded-lg bg-white border border-black/15 px-3.5 py-2.5 text-sm sm:text-base text-[#111111] placeholder:text-[#777777] focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                />
                {errors.phone && (
                  <p id="booking-phone-error" role="alert" className="mt-1 text-xs font-medium text-[#E10600]">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="booking-service" className="block text-sm font-semibold text-[#111111] mb-1.5">
                  Service wanted <span className="text-[#E10600]">*</span>
                </label>
                <select
                  id="booking-service"
                  name="service"
                  value={selectedService}
                  onChange={(e) => {
                    onSelectService(e.target.value);
                    if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                  }}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? 'booking-service-error' : undefined}
                  className="w-full rounded-lg bg-white border border-black/15 px-3.5 py-2.5 text-sm sm:text-base text-[#111111] focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                >
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.name}>
                      {service.name}
                    </option>
                  ))}
                  <option value="Other / not sure">Other / not sure</option>
                </select>
                {errors.service && (
                  <p id="booking-service-error" role="alert" className="mt-1 text-xs font-medium text-[#E10600]">
                    {errors.service}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="booking-day" className="block text-sm font-semibold text-[#111111] mb-1.5">
                  Preferred day <span className="text-xs font-normal text-[#555555]">(optional)</span>
                </label>
                <input
                  id="booking-day"
                  name="preferredDay"
                  type="text"
                  value={preferredDay}
                  onChange={(e) => setPreferredDay(e.target.value)}
                  placeholder="e.g. Saturday morning"
                  className="w-full rounded-lg bg-white border border-black/15 px-3.5 py-2.5 text-sm sm:text-base text-[#111111] placeholder:text-[#777777] focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                />
              </div>

              <div>
                <label htmlFor="booking-message" className="block text-sm font-semibold text-[#111111] mb-1.5">
                  Message <span className="text-xs font-normal text-[#555555]">(optional)</span>
                </label>
                <textarea
                  id="booking-message"
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us your car model or what problem you noticed"
                  className="w-full rounded-lg bg-white border border-black/15 px-3.5 py-2.5 text-sm sm:text-base text-[#111111] placeholder:text-[#777777] focus:outline-none focus:border-[#E10600] focus:ring-2 focus:ring-[#E10600]/20"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#E10600] hover:bg-[#c40500] text-white font-semibold text-base px-6 py-3.5 rounded-lg shadow-sm transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Send Booking on WhatsApp</span>
              </button>

              {submittedUrl && (
                <div
                  role="status"
                  className="mt-3 rounded-xl bg-white border border-[#25D366]/50 p-4 text-sm text-[#111111] space-y-2"
                >
                  <p className="font-semibold">Your booking message is ready for WhatsApp.</p>
                  <a
                    ref={waLauncherRef}
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-[#E10600] hover:underline"
                  >
                    <span>Continue to WhatsApp chat</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>
          </div>

          {/* Right Column: Map, Opening Hours, Payment & Contact Buttons */}
          <div className="lg:col-span-6 space-y-6">
            {/* Zoomable Map */}
            <div className="bg-[#F4F5F7] rounded-2xl p-4 sm:p-5 border border-black/6 shadow-xs">
              <iframe
                src={SITE_CONFIG.mapsEmbedUrl}
                title="Map to Oupa Motors"
                loading="lazy"
                allowFullScreen
                className="w-full h-[300px] md:h-[380px] rounded-xl border border-black/10 bg-[#E5E7EB]"
              />
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2 text-sm font-medium text-[#111111]">
                  <MapPin className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{SITE_CONFIG.address}</span>
                </div>
                <a
                  href={SITE_CONFIG.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#0A0A0A] hover:bg-[#222222] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Get directions</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="bg-[#F4F5F7] rounded-2xl p-6 border border-black/6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/8">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#E10600]" aria-hidden="true" />
                  <h3 className="font-display text-lg sm:text-xl text-[#111111]">Opening hours</h3>
                </div>
                <span
                  data-testid="shop-status-badge"
                  className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-md ${
                    statusNow.isOpen
                      ? 'bg-emerald-700 text-white'
                      : 'bg-[#161616] text-white'
                  }`}
                >
                  {statusNow.isOpen ? 'Open now' : 'Closed'}
                </span>
              </div>

              <dl className="mt-3 divide-y divide-black/6 text-sm">
                {OPENING_HOURS.map((row) => {
                  const isToday = row.dayIndex === statusNow.dayIndex;
                  return (
                    <div
                      key={row.day}
                      data-today={isToday ? 'true' : 'false'}
                      className={`py-2.5 px-2.5 rounded-lg flex items-center justify-between gap-4 ${
                        isToday ? 'bg-white font-semibold text-[#111111] shadow-2xs' : 'text-[#333333]'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{row.day}</span>
                        {isToday && (
                          <span className="text-xs font-semibold text-[#E10600]">(Today)</span>
                        )}
                      </dt>
                      <dd className="tabular-nums">{row.label}</dd>
                    </div>
                  );
                })}
              </dl>

              {/* Payments & Accessibility */}
              <div className="mt-5 pt-4 border-t border-black/8 space-y-2.5 text-sm text-[#111111]">
                <div className="flex items-center gap-2.5">
                  <Banknote className="w-4 h-4 text-[#E10600] shrink-0" aria-hidden="true" />
                  <span>Payments: cash and debit card</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Accessibility className="w-4 h-4 text-[#E10600] shrink-0" aria-hidden="true" />
                  <span>Wheelchair-accessible entrance</span>
                </div>
              </div>

              {/* Call & WhatsApp buttons */}
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 bg-[#0A0A0A] hover:bg-[#222222] text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#E10600]" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phone}</span>
                </a>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#E10600] hover:bg-[#c40500] text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp us</span>
                </a>
              </div>

              {/* Optional contact links hidden automatically if empty */}
              {hasOptionalSocials && (
                <div className="mt-4 pt-3 border-t border-black/8 flex flex-wrap gap-4 text-sm font-medium text-[#111111]">
                  {SITE_CONFIG.facebook && (
                    <a
                      href={SITE_CONFIG.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#E10600] underline"
                    >
                      Facebook
                    </a>
                  )}
                  {SITE_CONFIG.tiktok && (
                    <a
                      href={SITE_CONFIG.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#E10600] underline"
                    >
                      TikTok
                    </a>
                  )}
                  {SITE_CONFIG.email && (
                    <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#E10600] underline">
                      {SITE_CONFIG.email}
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
