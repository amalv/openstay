import { expect, it } from "vitest";
import { addDays, bookedColumns, nights, readStays } from "./stays";

const arrival = "2027-03-27";
const stay = {
  id: "test",
  room: "101",
  guest: "Sam Costa",
  start: arrival,
  end: "2027-03-30",
};

it("counts local nights across the daylight saving change", () => {
  expect(nights(stay)).toBe(3);
  expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
});

it("OPEN-1-AC03 clips the stay across weeks and leaves check-out free", () => {
  expect(bookedColumns(stay, "2027-03-21")).toBe("7 / 8");
  expect(bookedColumns(stay, "2027-03-28")).toBe("1 / 3");
  expect(bookedColumns(stay, stay.end)).toBeNull();
  expect(bookedColumns(stay, "2027-03-20")).toBeNull();
});

it("OPEN-1-AC04 restores saved stays without adding new samples", () => {
  expect(readStays(JSON.stringify([stay]), arrival)).toEqual([stay]);
  expect(readStays("[]", arrival)).toEqual([]);
});

it("protects unreadable saved data", () => {
  expect(() => readStays('[{"room":"101"}]', arrival)).toThrow();
});
