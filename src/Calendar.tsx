import {
  BedDouble,
  BedSingle,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";
import { addDays, bookedColumns, format, rooms, type Stay } from "./stays";

type CalendarProps = {
  stays: Stay[];
  today: string;
  week: string;
  navigate: (start: string) => void;
  create: (room: string, date: string) => void;
  inspect: (stay: Stay) => void;
};
export function initials(name: string) {
  const parts = name.split(/\s+/);
  return (
    (parts[0]?.[0] ?? "") + (parts.length > 1 ? (parts.at(-1)?.[0] ?? "") : "")
  ).toUpperCase();
}
export function Calendar({
  stays,
  today,
  week,
  navigate,
  create,
  inspect,
}: CalendarProps) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(week, i));
  const end = addDays(week, 6);
  const range = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).formatRange(new Date(week), new Date(end));
  return (
    <section className="card" aria-label="Room calendar">
      <div className="toolbar">
        <h2 className="flex items-center gap-2.5" aria-live="polite">
          <CalendarDays size={19} className="hidden sm:block text-teal-700" />
          {range}
        </h2>
        <div className="flex gap-2 items-center">
          <button
            type="button"
            className="secondary today"
            onClick={() => navigate(addDays(today, -2))}
          >
            Today
          </button>
          <div className="arrows flex">
            <button
              type="button"
              aria-label="Previous week"
              onClick={() => navigate(addDays(week, -7))}
            >
              <ChevronLeft size={17} />
            </button>
            <button
              type="button"
              aria-label="Next week"
              onClick={() => navigate(addDays(week, 7))}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
      <div className="calendarRow headerDays">
        <div className="pl-3 sm:pl-6">Room</div>
        <div className="grid grid-cols-7">
          {days.map((date) => (
            <div
              key={date}
              className="day"
              aria-current={date === today ? "date" : undefined}
            >
              <span>{format(date, { weekday: "short" })}</span>
              <b>{Number(date.slice(-2))}</b>
            </div>
          ))}
        </div>
      </div>
      {rooms.map((room) => {
        const Icon = room.number === "102" ? BedSingle : BedDouble;
        return (
          <div key={room.number} className="calendarRow">
            <div className="flex items-center pl-3 sm:pl-6 gap-3">
              <Icon
                size={20}
                className="hidden lg:block text-slate-500"
                strokeWidth={1.6}
              />
              <div>
                <strong>{room.number}</strong>
                <div className="roomName">{room.name}</div>
              </div>
            </div>
            <div className="relative grid grid-cols-7 content-center py-2 gap-y-1">
              <div className="absolute inset-0 grid grid-cols-7">
                {days.map((date) => (
                  <button
                    type="button"
                    key={date}
                    className="night"
                    data-today={date === today}
                    aria-label={`New stay in room ${room.number} on ${format(date)}`}
                    onClick={() => create(room.number, date)}
                  >
                    <Plus size={16} />
                  </button>
                ))}
              </div>
              {stays
                .filter((stay) => stay.room === room.number)
                .sort((a, b) => a.start.localeCompare(b.start))
                .map((stay) => {
                  const gridColumn = bookedColumns(stay, week);
                  if (!gridColumn) return null;
                  const info = `${stay.guest}, room ${stay.room}, ${format(stay.start)} to ${format(stay.end)}`;
                  return (
                    <button
                      type="button"
                      key={stay.id}
                      className="booking"
                      data-room={stay.room}
                      style={{ gridColumn }}
                      title={info}
                      aria-label={info}
                      onClick={() => inspect(stay)}
                    >
                      <span className="badge" aria-hidden="true">
                        {initials(stay.guest)}
                      </span>
                      <span className="truncate">{stay.guest}</span>
                    </button>
                  );
                })}
            </div>
          </div>
        );
      })}
    </section>
  );
}
