// Core logic (v2: fixes F1, F2 after agentic review)
export const ROOMS = {
  R101: { blocked: false, bookings: [[600, 660], [720, 780]] },
  R102: { blocked: true, bookings: [] },
  R201: { blocked: false, bookings: [] },
};

// F1 fix: strict integer syntax (optional minus + digits). Number() also accepts '1e2', '0x10', '+5'.
export const INTEGER_PATTERN = /^-?\d+$/;

export function parseMinutes(input) {
  const t = String(input).trim();
  if (t === '') return null;
  return INTEGER_PATTERN.test(t) ? Number(t) : NaN;
}

export function check(roomId, startStr, endStr) {
  // F2 fix: own keys only ('constructor', '__proto__' are not rooms)
  const room = Object.hasOwn(ROOMS, roomId) ? ROOMS[roomId] : undefined;
  if (!room) return { status: 'error', message: `Unknown room: ${roomId}` };
  const s = parseMinutes(startStr), e = parseMinutes(endStr);
  if (s === null || e === null) return { status: 'invalid', message: 'Start and end are required.' };
  if (!Number.isInteger(s) || !Number.isInteger(e)) return { status: 'invalid', message: 'Time must be a whole number of minutes.' };
  if (s < 0 || e > 1440) return { status: 'invalid', message: 'Time must be between 0 and 1440.' };
  if (s >= e) return { status: 'invalid', message: 'Start must be before end.' };
  if (e - s > 120) return { status: 'invalid', message: 'Maximum duration is 120 minutes.' };
  if (room.blocked) return { status: 'unavailable', message: 'Room is blocked.' };
  const clash = room.bookings.find(([a, b]) => s < b && e > a);
  if (clash) return { status: 'unavailable', message: `Overlaps booking ${clash[0]}-${clash[1]}.` };
  return { status: 'available', message: 'Room is available.' };
}
