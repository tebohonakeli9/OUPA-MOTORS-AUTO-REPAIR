import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Camera, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  SERVICES,
  type ServiceImageAsset,
  type ServiceItem,
} from '../config/siteConfig';
import { ServiceIcon } from './ServiceIcons';

interface ServicesSectionProps {
  onBookService: (serviceName: string) => void;
}

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeSlideByService, setActiveSlideByService] = useState<Record<string, number>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  // Must start with Engine Overhaul ("engine overall") for the gallery part
  const [activeGalleryId, setActiveGalleryId] = useState<string>(GALLERY_CATEGORIES[0].id);
  const [lightboxState, setLightboxState] = useState<{
    images: ServiceImageAsset[];
    index: number;
    title: string;
  } | null>(null);

  useEffect(() => {
    if (!lightboxState) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxState(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
            : null
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxState]);

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleImageError = (src: string) => {
    setFailedImages((prev) => ({ ...prev, [src]: true }));
  };

  const activeGalleryCategory =
    GALLERY_CATEGORIES.find((cat) => cat.id === activeGalleryId) ?? GALLERY_CATEGORIES[0];

  return (
    <section id="services" className="bg-[#F4F5F7] py-16 sm:py-24 px-4 sm:px-6 reveal-section">
      <div className="max-w-6xl mx-auto">
        <div className="w-12 h-1 bg-[#E10600] rounded-full mb-4" aria-hidden="true" />
        <h2 className="font-display text-3xl sm:text-4xl text-[#111111] tracking-tight text-balance">
          Choose your service
        </h2>
        <p className="mt-2 text-base text-[#444444]">Tap a service to see more.</p>

        {/* 8-Service Interactive Icon Grid */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4 items-start">
          {SERVICES.map((service: ServiceItem) => {
            const isExpanded = expandedId === service.id;
            const panelId = `service-panel-${service.id}`;
            const activeSlideIdx = activeSlideByService[service.id] ?? 0;
            const hasGallery = service.gallery.length > 0;
            const currentAsset = hasGallery
              ? service.gallery[activeSlideIdx] ?? service.gallery[0]
              : service.image
              ? { src: service.image, alt: service.imageAlt }
              : null;
            const isBroken = currentAsset ? Boolean(failedImages[currentAsset.src]) : true;

            const isBrakePads = service.id === 'brake-pads';

            return (
              <div
                key={service.id}
                className={`service-card-transition bg-white rounded-2xl border transition-all duration-200 ${
                  isExpanded
                    ? 'col-span-2 md:col-span-3 lg:col-span-4 border-[#E10600] shadow-md'
                    : 'border-black/8 shadow-xs hover:shadow-md hover:-translate-y-0.5'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => handleToggle(service.id)}
                  className="w-full p-4 sm:p-5 flex flex-col items-center text-center gap-3 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
                >
                  <span className="w-12 h-12 rounded-xl bg-[#E10600]/8 text-[#E10600] flex items-center justify-center shrink-0">
                    <ServiceIcon id={service.id} className="w-7 h-7" />
                  </span>
                  <span className="font-semibold text-sm sm:text-base text-[#111111] leading-snug">
                    {service.name}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#666666] transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-[#E10600]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isExpanded && (
                  <div
                    id={panelId}
                    className="px-4 sm:px-6 pb-6 pt-4 border-t border-black/6 flex flex-col items-center text-center gap-4"
                  >
                    {/* Service image or "Photo coming soon" tile UNDER icon */}
                    {currentAsset && !isBroken ? (
                      <div className="w-full max-w-lg space-y-2.5">
                        <div
                          className={`relative rounded-xl overflow-hidden aspect-[16/10] border border-black/6 ${
                            isBrakePads ? 'bg-white' : 'bg-[#161616]'
                          }`}
                        >
                          <img
                            src={currentAsset.src}
                            alt={currentAsset.alt}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() => handleImageError(currentAsset.src)}
                            className={`w-full h-full ${
                              isBrakePads ? 'object-contain p-2' : 'object-cover'
                            }`}
                          />
                        </div>

                        {service.gallery.length > 1 && (
                          <div className="flex items-center justify-center gap-2 overflow-x-auto py-0.5">
                            {service.gallery.map((item, idx) => (
                              <button
                                key={item.src}
                                type="button"
                                onClick={() =>
                                  setActiveSlideByService((prev) => ({
                                    ...prev,
                                    [service.id]: idx,
                                  }))
                                }
                                aria-label={`View ${service.name} photo ${idx + 1}`}
                                className={`w-13 h-10 rounded-md overflow-hidden border-2 shrink-0 cursor-pointer transition-opacity bg-white ${
                                  idx === activeSlideIdx
                                    ? 'border-[#E10600] opacity-100'
                                    : 'border-black/10 opacity-70 hover:opacity-100'
                                }`}
                              >
                                <img
                                  src={item.src}
                                  alt=""
                                  loading="lazy"
                                  decoding="async"
                                  referrerPolicy="no-referrer"
                                  className={`w-full h-full ${
                                    isBrakePads ? 'object-contain p-0.5' : 'object-cover'
                                  }`}
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="w-full max-w-md rounded-xl bg-[#F4F5F7] border border-dashed border-[#C9CCD1] py-8 px-4 flex flex-col items-center justify-center text-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-white text-[#E10600] flex items-center justify-center shadow-xs">
                          <ServiceIcon id={service.id} className="w-6 h-6" />
                        </div>
                        <div className="flex items-center gap-1.5 text-xs font-medium text-[#555555]">
                          <Camera className="w-3.5 h-3.5 text-[#E10600]" aria-hidden="true" />
                          <span>Photo coming soon</span>
                        </div>
                      </div>
                    )}

                    <p className="text-sm sm:text-base text-[#333333] max-w-xl leading-relaxed">
                      {service.shortLine}
                    </p>

                    <button
                      type="button"
                      onClick={() => onBookService(service.name)}
                      className="bg-[#E10600] hover:bg-[#c40500] text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
                    >
                      Book this service
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Workshop Gallery (Starts with Engine Overhaul) */}
        <div className="mt-14 pt-10 border-t border-black/8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#111111] tracking-tight">
                Workshop Gallery
              </h3>
              <p className="mt-1 text-sm sm:text-base text-[#444444]">
                Browse our work by category, starting with Engine Overall.
              </p>
            </div>
          </div>

          <div
            className="mt-5 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Workshop photo categories"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = category.id === activeGalleryCategory.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveGalleryId(category.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600] ${
                    isSelected
                      ? 'bg-[#E10600] text-white shadow-xs'
                      : 'bg-white text-[#222222] border border-black/10 hover:border-[#E10600]/60'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-label={activeGalleryCategory.label}
            className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4"
          >
            {activeGalleryCategory.images.map((asset, index) => (
              <button
                key={asset.src}
                type="button"
                onClick={() =>
                  setLightboxState({
                    images: activeGalleryCategory.images,
                    index,
                    title: activeGalleryCategory.label,
                  })
                }
                aria-label={`Open ${activeGalleryCategory.label} photo ${index + 1}`}
                className={`group relative rounded-xl overflow-hidden aspect-[4/3] border border-black/8 shadow-xs hover:shadow-md transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600] ${
                  activeGalleryCategory.id === 'brake-pads' ? 'bg-white' : 'bg-[#161616]'
                }`}
              >
                <img
                  src={asset.src}
                  alt={asset.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                    activeGalleryCategory.id === 'brake-pads' ? 'object-contain p-2' : 'object-cover'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Bottom CTA prompt */}
        <div className="mt-12 text-center bg-white rounded-2xl p-6 sm:p-8 border border-black/8 shadow-xs">
          <p className="text-base sm:text-lg font-medium text-[#111111]">
            Other services available. Ask us.
          </p>
          <a
            href="#contact"
            className="mt-4 inline-flex items-center justify-center bg-[#E10600] hover:bg-[#c40500] text-white font-semibold text-base px-8 py-3.5 rounded-lg shadow-sm transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
          >
            Contact me
          </a>
        </div>
      </div>

      {/* Simple accessible Lightbox Modal */}
      {lightboxState && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxState.title} photo viewer`}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxState(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#161616] rounded-2xl overflow-hidden border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <span className="text-sm font-semibold text-white">
                {lightboxState.title} ({lightboxState.index + 1} / {lightboxState.images.length})
              </span>
              <button
                type="button"
                onClick={() => setLightboxState(null)}
                aria-label="Close photo viewer"
                className="p-1.5 rounded-lg text-[#C9CCD1] hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center">
              <img
                src={lightboxState.images[lightboxState.index].src}
                alt={lightboxState.images[lightboxState.index].alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
              {lightboxState.images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index - 1 + prev.images.length) % prev.images.length,
                            }
                          : null
                      )
                    }
                    className="absolute left-3 p-2.5 rounded-full bg-black/70 text-white hover:bg-[#E10600] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
                      )
                    }
                    className="absolute right-3 p-2.5 rounded-full bg-black/70 text-white hover:bg-[#E10600] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
