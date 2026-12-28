import { Building2, Check, Monitor, Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Calendar, initials } from "./Calendar";
import { ReservationDialog, type Selection } from "./ReservationDialog";
import {
  addDays,
  format,
  localToday,
  nights,
  readStays,
  rooms,
  type Stay,
  storageKey,
} from "./stays";

function load(today: string) {
  try {
    return {
      stays: readStays(localStorage.getItem(storageKey), today),
      warning: "",
    };
  } catch {
    return {
      stays: [] as Stay[],
      warning:
        "Saved data is unavailable. Changes will only last for this session.",
    };
  }
}

function status(stay: Stay, today: string) {
  if (stay.end <= today) return "Checked out";
  if (stay.start > today) return "Upcoming";
  return "In house";
}

export default function App() {
  const [today] = useState(localToday);
  const [week, setWeek] = useState(() => addDays(today, -2));
  const [{ stays, warning }, setDesk] = useState(() => load(today));
  const [selection, setSelection] = useState<Selection | null>(null);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 3200);
    return () => clearTimeout(timer);
  }, [notice]);

  function save(stay: Stay) {
    const next = [stay, ...stays];
    let message = warning;
    if (!message) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        message =
          "Could not save on this device. New reservations will only last for this session.";
      }
    }
    setDesk({ stays: next, warning: message });
    if (stay.start < week || stay.start >= addDays(week, 7))
      setWeek(stay.start);
    setSelection(null);
    setSearch("");
    setNotice(
      message ? "Reservation added for this session" : "Reservation saved",
    );
  }
  const filtered = stays.filter((stay) =>
    stay.guest.toLowerCase().includes(search.trim().toLowerCase()),
  );
  const occupied = rooms.filter((room) =>
    stays.some(
      (s) => s.room === room.number && status(s, today) === "In house",
    ),
  ).length;
  return (
    <>
      <header className="top">
        <div className="wrap flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="brand">
              <img
                src={`${import.meta.env.BASE_URL}mark.svg`}
                alt=""
                width="34"
                height="34"
              />
              OpenStay
            </div>
            <div className="hidden sm:flex items-center gap-2 pl-6 border-l border-slate-200 text-sm font-medium">
              <Building2 size={16} /> Casa Brisa
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Monitor size={16} />
            {warning ? "Session only" : "Local demo"}
          </div>
        </div>
      </header>
      <main className="wrap pb-12">
        <div className="heading flex justify-between gap-3 items-center">
          <div>
            <h1>Reservations</h1>
            <p className="mt-1 text-slate-500 text-sm">
              {format(today, {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
          <button
            type="button"
            className="primary"
            aria-label="New reservation"
            onClick={() => setSelection({ room: "101", start: today })}
          >
            <Plus size={19} />
            <span>
              New<span className="hidden sm:inline"> reservation</span>
            </span>
          </button>
        </div>
        {warning && (
          <p role="alert" className="bg-amber-100 rounded-lg p-3 mb-4">
            {warning}
          </p>
        )}
        <Calendar
          week={week}
          today={today}
          navigate={setWeek}
          stays={stays}
          inspect={setSelection}
          create={(room, start) => setSelection({ room, start })}
        />
        <div className="flex gap-2 items-center text-[13px] text-slate-500 mt-3 mb-7">
          <span className="flex gap-0.5" aria-hidden="true">
            {rooms.map((r, i) => (
              <span
                key={r.number}
                className={`w-2.5 h-2.5 rounded-[3px] ${i < occupied ? "bg-teal-600" : "bg-slate-200"}`}
              />
            ))}
          </span>
          {occupied} of {rooms.length} rooms occupied tonight
        </div>
        <section className="card" aria-label="Reservation list">
          <div className="toolbar listTop">
            <div className="flex gap-2 items-center">
              <h2>All reservations</h2>
              <span className="count">{filtered.length}</span>
            </div>
            <label className="search">
              <Search size={16} />
              <input
                aria-label="Search guests"
                placeholder="Search guests"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
          </div>
          <table>
            <thead>
              <tr>
                <th>Guest</th>
                <th>Room</th>
                <th className="desktop">Check-in</th>
                <th className="desktop">Check-out</th>
                <th className="desktop">Nights</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((stay) => (
                <tr key={stay.id}>
                  <td>
                    <button
                      type="button"
                      className="guestButton"
                      onClick={() => setSelection(stay)}
                    >
                      <span
                        className="badge"
                        aria-hidden="true"
                        data-room={stay.room}
                      >
                        {initials(stay.guest)}
                      </span>
                      <span className="break-all">{stay.guest}</span>
                    </button>
                    <span className="mobileDates">
                      {format(stay.start, { day: "numeric", month: "short" })} –{" "}
                      {format(stay.end, { day: "numeric", month: "short" })}
                    </span>
                  </td>
                  <td>{stay.room}</td>
                  <td className="desktop">{format(stay.start)}</td>
                  <td className="desktop">{format(stay.end)}</td>
                  <td className="desktop">{nights(stay)}</td>
                  <td>
                    <span className="status" data-state={status(stay, today)}>
                      {status(stay, today)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!filtered.length && (
            <p className="text-center text-slate-500 py-10">
              {search ? "No matching guests" : "No reservations yet"}
            </p>
          )}
        </section>
      </main>
      {selection && (
        <ReservationDialog
          selection={selection}
          save={save}
          close={() => setSelection(null)}
        />
      )}
      {notice && (
        <div className="notice" role="status">
          <Check size={17} />
          {notice}
        </div>
      )}
    </>
  );
}
