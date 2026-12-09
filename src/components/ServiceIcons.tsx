import React from 'react';

interface IconProps {
  className?: string;
}

export function ServiceIcon({ id, className = 'w-9 h-9' }: { id: string; className?: string }) {
  switch (id) {
    case 'engine-service':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 2.5C9.5 6.2 7 9.2 7 13a5 5 0 0 0 10 0c0-3.8-2.5-6.8-5-10.5Z" />
          <path d="M10 14.5a2 2 0 0 0 2 2" />
        </svg>
      );
    case 'brake-pads':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="3" />
          <path d="M16.5 4.5a9.5 9.5 0 0 1 3 3l-2.2 1.8a6.2 6.2 0 0 0-2.6-2.6l1.8-2.2Z" />
        </svg>
      );
    case 'cv-joints':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M2 12h4l2-4 2 8 2-8 2 8 2-4h6" />
          <circle cx="18" cy="12" r="2.5" />
          <path d="M6 8.5v7" />
        </svg>
      );
    case 'ball-joints':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="9" r="3.5" />
          <path d="M12 2.5v3" />
          <path d="M7.5 11.5c.8 2 2.5 3.5 4.5 3.5s3.7-1.5 4.5-3.5" />
          <path d="M5 17.5h14l-1.5 3H6.5L5 17.5Z" />
        </svg>
      );
    case 'shocks':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="4" r="1.75" />
          <circle cx="12" cy="20" r="1.75" />
          <path d="M12 5.75v2" />
          <path d="M12 16.25v2" />
          <path d="M8.5 8.5l7 1.5-7 2 7 2-7 2" />
        </svg>
      );
    case 'starter':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="6" y="7" width="11" height="10" rx="2" />
          <path d="M17 9.5h3.5v5H17" />
          <path d="M2.5 12H6" />
          <path d="M9.5 4.5v2.5M13.5 4.5v2.5" />
          <path d="M11 10l-1.5 2h3L11 14" />
        </svg>
      );
    case 'car-electrical-engine-rebuild':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="6.5" width="18" height="13" rx="2" />
          <path d="M7 6.5V4.5h2v2M15 6.5V4.5h2v2" />
          <path d="M12.5 10l-2.5 3h3L11.5 16" />
          <path d="M16.5 12.5h2M5.5 12.5h2" />
        </svg>
      );
    case 'engine-overall':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M5 10V7h3l1.5-2h5L16 7h3v3h2v6h-2v2h-4l-1.5 2h-3L9 18H5v-2H3v-6h2Z" />
          <circle cx="12" cy="12.5" r="2.5" />
        </svg>
      );
  }
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.1-1.33a9.96 9.96 0 0 0 4.94 1.3h.01c5.52 0 10.01-4.49 10.01-10.02A9.97 9.97 0 0 0 12.04 2Zm5.82 14.15c-.25.7-1.45 1.34-2.01 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.64-3.06-1.32-5.06-4.41-5.21-4.61-.15-.2-1.24-1.65-1.24-3.15s.79-2.23 1.07-2.54c.28-.3.61-.38.81-.38.2 0 .4 0 .58.01.19.01.44-.07.69.52.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.46.53-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.16 1.37 2.46 1.52.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.08.13.08.74-.17 1.44Z" />
    </svg>
  );
}
