import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  normalizeAppointments,
  parseStoredAppointments,
} from '../src/services/appointmentPersistence.ts';

const appointment = {
  id: 'private-1',
  title: 'Privat avtale',
  startDate: '2027-01-02T09:00:00.000Z',
  createdAt: '2027-01-01T09:00:00.000Z',
  calendarType: 'private',
  notificationId: 'notification-1',
};

test('existing private data remains compatible', () => {
  assert.deepEqual(parseStoredAppointments(JSON.stringify([appointment])), [appointment]);
  assert.deepEqual(normalizeAppointments([appointment]), [appointment]);
});

test('invalid dates and other calendar records are excluded', () => {
  const records = [
    appointment,
    { ...appointment, id: 'invalid', startDate: 'bad' },
    { ...appointment, id: 'other', calendarType: 'other' },
    { ...appointment, id: 'missing', calendarType: undefined },
  ];
  assert.deepEqual(parseStoredAppointments(JSON.stringify(records)), [appointment]);
});

test('private entries are sorted and unsupported metadata is discarded', () => {
  const later = { ...appointment, id: 'later', startDate: '2027-01-03T09:00:00.000Z' };
  const earlier = { ...appointment, title: ' Privat avtale ', ignored: 'discard' };
  assert.deepEqual(normalizeAppointments([later, earlier]), [appointment, later]);
});
