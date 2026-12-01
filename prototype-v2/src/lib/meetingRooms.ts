/**
 * Official iKame Meeting Rooms Directory — Peak View Building
 * Single source of truth used across Calendar, My Requests, AI Assistant & iWiki.
 */

export type PeakViewFloor = 'Tầng 9' | 'Tầng 10' | 'Tầng 19' | 'Tầng 20';

export type RoomEquipment = 'TV' | 'Bảng trắng' | 'Camera';

export interface IkameMeetingRoom {
  id: string;
  name: string;
  buildingGroup: 'Peak View 9th' | 'Peak View 10th' | 'Peak View 19th' | 'Peak View 20th';
  floor: PeakViewFloor;
  seats: number;
  capacity: number; // Alias for MyRequestsPage compatibility
  frequent?: boolean;
  equipment: RoomEquipment[];
  gear: string;
  busyHours: number[]; // Discrete 9..17 hours for Calendar & AI timeline
  busyRanges: [number, number][]; // Continuous decimal ranges for MyRequestsPage timeline
}

export const PEAK_VIEW_FLOORS: PeakViewFloor[] = ['Tầng 9', 'Tầng 10', 'Tầng 19', 'Tầng 20'];

export const IKAME_MEETING_ROOMS: IkameMeetingRoom[] = [
  // Peak View 9th (Được sử dụng thường xuyên)
  {
    id: 'rm-creative-9',
    name: 'Creative Space (9th)',
    buildingGroup: 'Peak View 9th',
    floor: 'Tầng 9',
    seats: 15,
    capacity: 15,
    frequent: true,
    equipment: ['TV', 'Bảng trắng', 'Camera'],
    gear: 'TV 4K · Bảng kính · Camera họp',
    busyHours: [9, 10, 14],
    busyRanges: [[9.5, 10.5], [14, 15]],
  },
  {
    id: 'rm-autonomy-9',
    name: 'Autonomy Space (9th)',
    buildingGroup: 'Peak View 9th',
    floor: 'Tầng 9',
    seats: 40,
    capacity: 40,
    frequent: true,
    equipment: ['TV', 'Camera'],
    gear: 'Màn lớn · Loa/Mic · Townhall 40 chỗ',
    busyHours: [9, 10],
    busyRanges: [[9, 10.5]],
  },
  {
    id: 'rm-yellow-booth-9',
    name: 'Recognition booth - Yellow',
    buildingGroup: 'Peak View 9th',
    floor: 'Tầng 9',
    seats: 4,
    capacity: 4,
    frequent: true,
    equipment: ['Camera'],
    gear: 'Booth cách âm · 1:1 & nhóm nhỏ',
    busyHours: [10, 11],
    busyRanges: [[10.5, 11.5]],
  },

  // Peak View 10th
  {
    id: 'rm-passion-10',
    name: 'Passion (10th)',
    buildingGroup: 'Peak View 10th',
    floor: 'Tầng 10',
    seats: 10,
    capacity: 10,
    equipment: ['TV', 'Bảng trắng'],
    gear: 'TV 65" · Bảng trắng',
    busyHours: [11, 15],
    busyRanges: [[11, 12], [15, 16]],
  },
  {
    id: 'rm-think-big-10',
    name: 'Think Big (10th)',
    buildingGroup: 'Peak View 10th',
    floor: 'Tầng 10',
    seats: 30,
    capacity: 30,
    equipment: ['TV', 'Bảng trắng', 'Camera'],
    gear: 'TV lớn · Camera họp · Workshop 30 chỗ',
    busyHours: [13, 14],
    busyRanges: [[13, 15]],
  },

  // Peak View 19th
  {
    id: 'rm-innovation-19',
    name: 'Innovation (19th)',
    buildingGroup: 'Peak View 19th',
    floor: 'Tầng 19',
    seats: 12,
    capacity: 12,
    equipment: ['TV', 'Bảng trắng', 'Camera'],
    gear: 'TV 4K · Bảng kính · Meet Box',
    busyHours: [10, 14],
    busyRanges: [[10, 11], [14, 15]],
  },

  // Peak View 20th
  {
    id: 'rm-grow-everyday-20',
    name: 'Grow Everyday (20th)',
    buildingGroup: 'Peak View 20th',
    floor: 'Tầng 20',
    seats: 24,
    capacity: 24,
    equipment: ['TV', 'Bảng trắng', 'Camera'],
    gear: 'TV lớn · Bảng trắng · Camera họp',
    busyHours: [9, 16],
    busyRanges: [[9, 10], [16, 17]],
  },
  {
    id: 'rm-level-up-20',
    name: 'Level Up (20th)',
    buildingGroup: 'Peak View 20th',
    floor: 'Tầng 20',
    seats: 28,
    capacity: 28,
    equipment: ['TV', 'Bảng trắng', 'Camera'],
    gear: 'Màn chiếu · Hệ thống họp trực tuyến',
    busyHours: [13, 14, 15],
    busyRanges: [[13, 16]],
  },
];

export const WORKING_HOURS = [9, 10, 11, 13, 14, 15, 16, 17] as const;

export function isRoomFreeForWindow(
  room: IkameMeetingRoom,
  start: number,
  durationHours: number
): boolean {
  const end = Math.min(18, start + durationHours);
  return !room.busyRanges.some(([bStart, bEnd]) => start < bEnd && end > bStart);
}

export function formatRoomOption(room: IkameMeetingRoom): string {
  return `${room.name} — ${room.floor} (${room.seats} chỗ)`;
}

export function formatHourLabel(h: number): string {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

/**
 * Given a discrete start hour (e.g. 15), returns the end hour of the continuous free window up to 18:00.
 * Returns null if the room is busy at startHour.
 */
export function getFreeUntilHour(room: IkameMeetingRoom, startHour: number): number | null {
  const start = Math.floor(startHour);
  if (room.busyHours.includes(start)) return null;
  let end = start + 1;
  while (end < 18 && !room.busyHours.includes(end)) {
    end += 1;
  }
  return end;
}

/**
 * Returns up to `limit` upcoming free discrete start hours after `afterHour` (within 09:00..17:00).
 */
export function getNextFreeHours(room: IkameMeetingRoom, afterHour: number, limit = 2): number[] {
  const slots: number[] = [];
  for (const h of [9, 10, 11, 13, 14, 15, 16, 17]) {
    if (h > Math.floor(afterHour) && !room.busyHours.includes(h)) {
      slots.push(h);
      if (slots.length >= limit) break;
    }
  }
  return slots;
}

/**
 * Given continuous busyRanges, returns the hour until which the room remains free starting from `start` (up to 18:00).
 * Returns null if the room overlaps a busy range within [start, end].
 */
export function getFreeRangeUntil(room: IkameMeetingRoom, start: number, end: number): number | null {
  const overlaps = room.busyRanges.some(([bStart, bEnd]) => start < bEnd && end > bStart);
  if (overlaps) return null;
  const nextBusyStart = room.busyRanges
    .map(([bStart]) => bStart)
    .filter((bStart) => bStart >= end)
    .sort((a, b) => a - b)[0];
  return nextBusyStart ?? 18;
}

/**
 * Returns up to `limit` upcoming free half-hour start slots for a given duration after `preferredStart`.
 */
export function getNextFreeRangeStarts(
  room: IkameMeetingRoom,
  preferredStart: number,
  durationHours: number,
  limit = 2
): number[] {
  const candidates = [9, 9.5, 10, 10.5, 11, 13.5, 14, 14.5, 15, 15.5, 16, 16.5, 17];
  const slots: number[] = [];
  for (const s of candidates) {
    if (s <= preferredStart || s + durationHours > 18) continue;
    const busy = room.busyRanges.some(([bStart, bEnd]) => s < bEnd && s + durationHours > bStart);
    if (!busy) {
      // Avoid redundant adjacent 30-min duplicate suggestions like 16:00 and 16:30 if 17:00 is nicer
      if (slots.length > 0 && s - slots[slots.length - 1] < 1) continue;
      slots.push(s);
      if (slots.length >= limit) break;
    }
  }
  return slots;
}
