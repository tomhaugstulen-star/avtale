import type { Appointment } from '@/src/models/Appointment';

const MAX_TITLE_LENGTH = 200;
const MAX_ID_LENGTH = 200;

function optionalString(value: unknown, maxLength: number) {
  if (typeof value !== 'string') return undefined;
  const normalized = value.trim().slice(0, maxLength);
  return normalized || undefined;
}

function validIsoDate(value: unknown) {
  if (typeof value !== 'string') return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

function normalizeAppointment(
  value: unknown,
): Appointment | null {
  if (!value || typeof value !== 'object') return null;
  const record = value as Record<string, unknown>;
  const id = optionalString(record.id, MAX_ID_LENGTH);
  const title = optionalString(record.title, MAX_TITLE_LENGTH);
  const startDate = validIsoDate(record.startDate);
  const createdAt = validIsoDate(record.createdAt) ?? startDate;

  if (!id || !title || !startDate || !createdAt) return null;
  if (record.calendarType !== 'private') return null;

  return {
    id,
    title,
    startDate,
    createdAt,
    calendarType: 'private',
    notificationId: optionalString(record.notificationId, 512),
  };
}

export function parseStoredAppointments(
  raw: string,
) {
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) return [];

  return parsed
    .map((item) => normalizeAppointment(item))
    .filter((item): item is Appointment => Boolean(item))
    .sort((first, second) => first.startDate.localeCompare(second.startDate));
}

export function normalizeAppointments(
  items: Appointment[],
) {
  return items
    .map((item) => normalizeAppointment(item))
    .filter((item): item is Appointment => Boolean(item))
    .sort((first, second) => first.startDate.localeCompare(second.startDate));
}
