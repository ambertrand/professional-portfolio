import { expect, test } from "@playwright/test";

test("the exported preview is reachable and navigation works on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  await expect(
    page.getByRole("heading", {
      name: "Hi, I'm Alex. I build software that matters.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("img", { name: "Portrait of Alex Bertrand" }),
  ).toBeVisible();
  await expect(
    page.getByRole("img", { name: "Portrait of Alex Bertrand" }),
  ).toHaveAttribute("src", "/images/Alex-headshot.jpg");
  const emailLinks = page.getByRole("link", {
    name: "alex.m.bertrand@gmail.com",
  });
  await expect(emailLinks).toHaveCount(2);
  await expect(emailLinks.first()).toHaveAttribute(
    "href",
    "mailto:alex.m.bertrand@gmail.com",
  );
  await expect(emailLinks.last()).toHaveAttribute(
    "href",
    "mailto:alex.m.bertrand@gmail.com",
  );
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Contact", exact: true }),
  ).toHaveAttribute("href", "mailto:alex.m.bertrand@gmail.com");
  await page.getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/about\/$/);
  await expect(
    page.getByRole("heading", { name: "A little about how I work" }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("the résumé and experience pages use the approved PDF content", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/experience/");

  await expect(
    page.getByRole("heading", { name: "Software Engineer" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Front-End Engineer I" }),
  ).toBeVisible();

  await page.goto("/resume/");
  const resumeDownload = page.getByRole("link", {
    name: "Download résumé (PDF)",
  });
  await expect(resumeDownload).toHaveAttribute(
    "href",
    "/resume/Alexander_Bertrand_resume.pdf",
  );
  const pdfResponse = await request.get(
    "/resume/Alexander_Bertrand_resume.pdf",
  );
  expect(pdfResponse.status()).toBe(200);
  expect(pdfResponse.headers()["content-type"]).toContain("application/pdf");
});

test("the home page fits a 320px viewport without horizontal scrolling", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");

  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
});

test("unknown paths return the static not-found page", async ({ page }) => {
  const response = await page.goto("/not-a-published-route/");

  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
});
