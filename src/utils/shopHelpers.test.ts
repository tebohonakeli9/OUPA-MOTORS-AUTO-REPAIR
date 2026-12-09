import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppBookingUrl,
  getJohannesburgStatus,
  validateBookingForm,
} from './shopHelpers';

test('getJohannesburgStatus identifies weekday open and closed boundaries in Africa/Johannesburg', () => {
  // Africa/Johannesburg is UTC+2 year-round.
  // Monday 2026-12-07 08:00 SAST == 06:00 UTC
  const monOpen = new Date('2026-12-07T06:00:00Z');
  const resOpen = getJohannesburgStatus(monOpen);
  assert.equal(resOpen.dayName, 'Monday');
  assert.equal(resOpen.timeString, '08:00');
  assert.equal(resOpen.isOpen, true);

  // Monday 17:00 SAST == 15:00 UTC -> Closed
  const monClosed = new Date('2026-12-07T15:00:00Z');
  const resClosed = getJohannesburgStatus(monClosed);
  assert.equal(resClosed.dayName, 'Monday');
  assert.equal(resClosed.isOpen, false);
});

test('getJohannesburgStatus identifies Sunday shorter hours (09:00 - 16:30 SAST)', () => {
  // Sunday 2026-12-06 08:59 SAST == 06:59 UTC -> Closed
  assert.equal(getJohannesburgStatus(new Date('2026-12-06T06:59:00Z')).isOpen, false);
  // Sunday 09:00 SAST == 07:00 UTC -> Open
  assert.equal(getJohannesburgStatus(new Date('2026-12-06T07:00:00Z')).isOpen, true);
  // Sunday 16:29 SAST == 14:29 UTC -> Open
  assert.equal(getJohannesburgStatus(new Date('2026-12-06T14:29:00Z')).isOpen, true);
  // Sunday 16:30 SAST == 14:30 UTC -> Closed
  assert.equal(getJohannesburgStatus(new Date('2026-12-06T14:30:00Z')).isOpen, false);
});

test('validateBookingForm catches missing/invalid fields and accepts valid entries', () => {
  const emptyErrors = validateBookingForm({
    name: '',
    phone: '',
    service: '',
    preferredDay: '',
    message: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.service);

  const shortPhoneErrors = validateBookingForm({
    name: 'Thabo',
    phone: '1234',
    service: 'Brake Pads',
    preferredDay: '',
    message: '',
  });
  assert.equal(shortPhoneErrors.name, undefined);
  assert.ok(shortPhoneErrors.phone);
  assert.equal(shortPhoneErrors.service, undefined);

  const validErrors = validateBookingForm({
    name: 'Thabo Mokoena',
    phone: '073 393 8527',
    service: 'Engine Overall',
    preferredDay: 'Saturday',
    message: 'Need a quote',
  });
  assert.deepEqual(validErrors, {});
});

test('buildWhatsAppBookingUrl formats wa.me link with all entered details', () => {
  const url = buildWhatsAppBookingUrl('27733938527', {
    name: 'Lerato',
    phone: '082 555 1234',
    service: 'Brake Pads',
    preferredDay: 'Friday',
    message: 'Front pads squeaking',
  });

  assert.ok(url.startsWith('https://wa.me/27733938527?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Name: Lerato/);
  assert.match(decoded, /Phone: 082 555 1234/);
  assert.match(decoded, /Service: Brake Pads/);
  assert.match(decoded, /Preferred day: Friday/);
  assert.match(decoded, /Details: Front pads squeaking/);
});
