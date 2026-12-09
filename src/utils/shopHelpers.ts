import { OPENING_HOURS, type OpeningHourRow } from '../config/siteConfig';

export interface JohannesburgStatus {
  dayName: string;
  dayIndex: number;
  timeString: string;
  isOpen: boolean;
}

export interface BookingFormValues {
  name: string;
  phone: string;
  service: string;
  preferredDay: string;
  message: string;
}

export interface BookingFormErrors {
  name?: string;
  phone?: string;
  service?: string;
}

const WEEKDAY_TO_INDEX: Record<string, number> = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
};

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map((part) => Number.parseInt(part, 10));
  return h * 60 + m;
}

export function getJohannesburgStatus(
  now: Date = new Date(),
  hours: readonly OpeningHourRow[] = OPENING_HOURS
): JohannesburgStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Johannesburg',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Monday';
  let hourPart = parts.find((p) => p.type === 'hour')?.value ?? '08';
  const minutePart = parts.find((p) => p.type === 'minute')?.value ?? '00';

  if (hourPart === '24') {
    hourPart = '00';
  }

  const dayIndex = WEEKDAY_TO_INDEX[weekdayPart] ?? 1;
  const currentMinutes = Number.parseInt(hourPart, 10) * 60 + Number.parseInt(minutePart, 10);
  const todayRule = hours.find((row) => row.dayIndex === dayIndex);

  const isOpen = todayRule
    ? currentMinutes >= toMinutes(todayRule.open) && currentMinutes < toMinutes(todayRule.close)
    : false;

  return {
    dayName: weekdayPart,
    dayIndex,
    timeString: `${hourPart}:${minutePart}`,
    isOpen,
  };
}

export function validateBookingForm(values: BookingFormValues): BookingFormErrors {
  const errors: BookingFormErrors = {};

  const trimmedName = values.name.trim();
  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Please enter at least 2 characters for your name.';
  }

  const trimmedPhone = values.phone.trim();
  const digitsOnly = trimmedPhone.replace(/\D/g, '');
  if (!trimmedPhone) {
    errors.phone = 'Please enter your phone number.';
  } else if (digitsOnly.length < 9 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone number (e.g. 073 393 8527).';
  }

  if (!values.service.trim()) {
    errors.service = 'Please choose a service.';
  }

  return errors;
}

export function buildWhatsAppBookingUrl(whatsappNumber: string, values: BookingFormValues): string {
  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  const lines = [
    'Hello Oupa Motors, I would like to book a service:',
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Service: ${values.service.trim()}`,
  ];

  if (values.preferredDay.trim()) {
    lines.push(`Preferred day: ${values.preferredDay.trim()}`);
  }
  if (values.message.trim()) {
    lines.push(`Details: ${values.message.trim()}`);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}
