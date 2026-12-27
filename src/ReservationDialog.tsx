import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { addDays, format, nights, rooms, type Stay } from "./stays";

export type Selection = Stay | Pick<Stay, "room" | "start">;

export function ReservationDialog({
  selection,
  close,
  save,
}: {
  selection: Selection;
  close: () => void;
  save: (stay: Stay) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState("");
  const existing = "id" in selection ? selection : null;
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog ref={ref} aria-labelledby="modal-title" onClose={close}>
      <div className="flex items-center justify-between mb-5">
        <h2 id="modal-title">
          {existing ? "Reservation details" : "New reservation"}
        </h2>
        <button
          className="close"
          type="button"
          aria-label="Close dialog"
          onClick={close}
        >
          <X size={20} />
        </button>
      </div>
      {existing ? (
        <div>
          <p className="text-xl font-semibold break-words">{existing.guest}</p>
          <p className="mt-1 text-slate-600">
            Room {existing.room} ·{" "}
            {rooms.find((r) => r.number === existing.room)?.name}
          </p>
          <dl className="grid grid-cols-2 gap-3 my-6">
            <div>
              <dt>Check-in</dt>
              <dd>{format(existing.start)}</dd>
            </div>
            <div>
              <dt>Check-out</dt>
              <dd>{format(existing.end)}</dd>
            </div>
          </dl>
          <div className="flex items-center justify-between">
            <span>
              {nights(existing)} {nights(existing) === 1 ? "night" : "nights"}
            </span>
            <button type="button" className="primary" onClick={close}>
              Done
            </button>
          </div>
        </div>
      ) : (
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const field = (name: string) => String(data.get(name) ?? "").trim();
            const guest = field("guest"),
              room = field("room"),
              start = field("start"),
              end = field("end");
            if (!guest) return setError("Enter a guest name.");
            if (end <= start)
              return setError("Check-out must be after check-in.");
            save({ id: crypto.randomUUID(), guest, room, start, end });
          }}
        >
          <label>
            Guest name
            <input
              className="field"
              name="guest"
              required
              maxLength={70}
              placeholder="Full name"
              autoComplete="off"
            />
          </label>
          <label>
            Room
            <select className="field" name="room" defaultValue={selection.room}>
              {rooms.map((room) => (
                <option key={room.number} value={room.number}>
                  {room.number} · {room.name}
                </option>
              ))}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label>
              Check-in
              <input
                className="field"
                name="start"
                type="date"
                defaultValue={selection.start}
                min="0001-01-01"
                max="9999-12-30"
                required
              />
            </label>
            <label>
              Check-out
              <input
                className="field"
                name="end"
                type="date"
                defaultValue={addDays(selection.start, 1)}
                min="0001-01-02"
                max="9999-12-31"
                required
              />
            </label>
          </div>
          {error && (
            <p role="alert" className="text-red-700">
              {error}
            </p>
          )}
          <p className="text-sm text-slate-500">
            Demo only. Use fictional names. Reservations are saved in this
            browser.
          </p>
          <div className="flex justify-end gap-3 mt-2">
            <button type="button" className="secondary" onClick={close}>
              Cancel
            </button>
            <button type="submit" className="primary">
              Save reservation
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
