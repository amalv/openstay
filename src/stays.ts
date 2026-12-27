export const rooms = [
  { number: "101", name: "Standard Queen" },
  { number: "102", name: "Standard Twin" },
  { number: "103", name: "Deluxe King" },
  { number: "104", name: "Deluxe Queen" },
  { number: "105", name: "Junior Suite" },
];

export type Stay = {
  id: string;
  guest: string;
  room: string;
  start: string;
  end: string;
};
export const storageKey = "openstay.reservations.v1";

const day = 86_400_000;
export function localToday() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10);
}
export function addDays(date: string, count: number) {
  return new Date(Date.parse(date) + count * day).toISOString().slice(0, 10);
}
export function format(
  date: string,
  options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
  },
) {
  return new Date(date).toLocaleDateString("en-GB", {
    ...options,
    timeZone: "UTC",
  });
}
function distance(start: string, end: string) {
  return (Date.parse(end) - Date.parse(start)) / day;
}
export function nights(stay: Stay) {
  return distance(stay.start, stay.end);
}

// The first grid line is 1, the line after the last night is 8.
export function bookedColumns(stay: Stay, week: string) {
  const first = Math.max(0, distance(week, stay.start));
  const last = Math.min(7, distance(week, stay.end));
  return last > first ? `${first + 1} / ${last + 1}` : null;
}

function samples(today: string): Stay[] {
  function sample(guest: string, room: string, from: number, to: number) {
    return {
      id: guest,
      guest,
      room,
      start: addDays(today, from),
      end: addDays(today, to),
    };
  }
  return [
    sample("Clara Silva", "101", -2, 1),
    sample("James Bennett", "102", -1, 3),
    sample("Sofia Marin", "103", 0, 2),
    sample("Leo Park", "105", -2, 0),
    sample("Amelia Chen", "104", 1, 5),
    sample("Oliver Grant", "101", 3, 5),
    sample("Nora Costa", "105", 2, 4),
  ];
}

function isDay(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^\d{4}-\d\d-\d\d$/.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    addDays(value, 0) === value
  );
}

export function readStays(raw: string | null, today: string): Stay[] {
  if (raw === null) return samples(today);
  const saved: unknown = JSON.parse(raw);
  if (
    !Array.isArray(saved) ||
    !saved.every(
      (stay) =>
        stay &&
        typeof stay.id === "string" &&
        typeof stay.guest === "string" &&
        stay.guest.trim() &&
        rooms.some((room) => room.number === stay.room) &&
        isDay(stay.start) &&
        isDay(stay.end) &&
        stay.start < stay.end,
    )
  ) {
    throw new Error("Invalid saved reservations");
  }
  return saved;
}
