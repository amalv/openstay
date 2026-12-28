import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date(2027, 0, 13, 12));
  await page.goto("./");
});

test("show sample stays across five rooms @OPEN-1-AC01 @OPEN-5-AC01", async ({
  page,
}) => {
  await expect(page).toHaveURL(/\/openstay\/$/);
  const logo = page.getByRole("banner").locator("img");
  await expect(logo).toHaveAttribute("src", "/openstay/mark.svg");
  await expect
    .poll(() => logo.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  const calendar = page.getByRole("region", { name: "Room calendar" });
  for (const room of ["101", "102", "103", "104", "105"]) {
    await expect(calendar.getByText(room, { exact: true })).toBeVisible();
  }
  await expect(
    calendar.getByRole("button", { name: /Clara Silva, room 101/ }),
  ).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(await page.evaluate(() => window.innerWidth));
});

test("record and retain a stay across weeks @OPEN-1-AC02 @OPEN-1-AC03 @OPEN-1-AC04", async ({
  page,
}) => {
  await page.getByRole("button", { name: "New reservation" }).click();
  const form = page.getByRole("dialog");
  await form.getByLabel("Guest name").fill("Ari Flores");
  await form.getByLabel("Room").selectOption("105");
  await form.getByLabel("Check-in").fill("2027-01-17");
  await form.getByLabel("Check-out").fill("2027-01-20");
  await form.getByRole("button", { name: "Save reservation" }).click();
  const list = page.getByRole("region", { name: "Reservation list" });
  const calendar = page.getByRole("region", { name: "Room calendar" });
  await expect(list.getByText("Ari Flores")).toBeVisible();
  const booked = calendar.getByRole("button", { name: /Ari Flores, room 105/ });
  await expect(booked).toBeVisible();
  const previous = calendar.getByRole("button", {
    name: /Nora Costa, room 105/,
  });
  expect((await booked.boundingBox())?.y).toBe(
    (await previous.boundingBox())?.y,
  );
  await expect(booked).toHaveCSS("grid-column", "7 / 8");
  await page.getByRole("button", { name: "Next week" }).click();
  await expect(booked).toHaveCSS("grid-column", "1 / 3");
  await booked.click();
  await expect(form.getByText("3 nights")).toBeVisible();
  await form.getByRole("button", { name: "Done" }).click();
  await page.reload();
  await expect(list.getByText("Ari Flores")).toBeVisible();
  await page.getByPlaceholder("Search guests").fill("ari fl");
  await expect(list.getByText("Clara Silva")).toHaveCount(0);
  await expect(list.getByText("Ari Flores")).toBeVisible();
});

test("request a later check-out @OPEN-1-AC05", async ({ page }) => {
  await page.getByRole("button", { name: "New reservation" }).click();
  const form = page.getByRole("dialog");
  await form.getByLabel("Guest name").fill("Noa Sol");
  await form.getByLabel("Check-in").fill("2027-01-13");
  await form.getByLabel("Check-out").fill("2027-01-13");
  await form.getByRole("button", { name: "Save reservation" }).click();
  await expect(form.getByRole("alert")).toContainText("after check-in");
  await page.keyboard.press("Escape");
  await expect(page.getByText("Noa Sol")).toHaveCount(0);
});
