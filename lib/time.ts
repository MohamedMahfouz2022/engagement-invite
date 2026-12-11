/**
 * The wall-clock timezone invitations are written and read in.
 *
 * The admin types a date and time the way it reads on a Cairo calendar, and guests
 * read the invitation in Cairo too. `event_date` is stored as a UTC instant, so the
 * conversion happens at the two edges: the form value going in, and the display
 * going out. Cairo has daylight saving, so the offset is looked up for the specific
 * instant instead of being hardcoded.
 */
export const INVITATION_TIME_ZONE = "Africa/Cairo";

const WALL_CLOCK = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/;

function partsOf(instant: Date, withSeconds: boolean) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: INVITATION_TIME_ZONE,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    ...(withSeconds ? { second: "2-digit" } : {}),
  }).formatToParts(instant);
  const at: Record<string, string> = {};
  for (const part of parts) if (part.type !== "literal") at[part.type] = part.value;
  return at;
}

/** How far the invitation timezone is ahead of UTC at that instant, in milliseconds. */
function zoneOffsetMs(instant: Date): number {
  const at = partsOf(instant, true);
  const asUtc = Date.UTC(Number(at.year), Number(at.month) - 1, Number(at.day), Number(at.hour), Number(at.minute), Number(at.second));
  return asUtc - instant.getTime();
}

/**
 * A `datetime-local` value such as "2026-12-20T19:30", read as wall time in Cairo,
 * returned as the UTC instant to store. Null when the value isn't a date and time.
 */
export function wallClockToInstant(value: string): Date | null {
  const match = WALL_CLOCK.exec(value.trim());
  if (!match) return null;
  const [year, month, day, hour, minute] = match.slice(1).map(Number);
  const wallAsUtc = Date.UTC(year, month - 1, day, hour, minute);
  if (Number.isNaN(wallAsUtc)) return null;
  // The offset depends on the instant, so resolve it once and then again on that
  // answer, in case the first guess landed on the other side of a DST switch.
  const firstGuess = new Date(wallAsUtc - zoneOffsetMs(new Date(wallAsUtc)));
  const instant = new Date(wallAsUtc - zoneOffsetMs(firstGuess));
  return Number.isNaN(instant.getTime()) ? null : instant;
}

/** A stored instant as the `datetime-local` value it should show in Cairo. */
export function instantToWallClock(value: string | Date): string {
  const instant = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(instant.getTime())) return "";
  const at = partsOf(instant, false);
  return `${at.year}-${at.month}-${at.day}T${at.hour}:${at.minute}`;
}
