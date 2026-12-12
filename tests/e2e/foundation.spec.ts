import { expect, test } from "@playwright/test";

test("the homepage sections and navigation work on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  await expect(
    page.getByRole("heading", {
      name: "Full-stack systems, built for people and engineered to last.",
    }),
  ).toBeVisible();
  await expect(
    page.getByText("Open to new opportunities", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("img", { name: "Portrait of Alex Bertrand" }),
  ).toBeVisible();
  await expect(
    page.getByRole("img", { name: "Portrait of Alex Bertrand" }),
  ).toHaveAttribute("src", "/images/Alex-headshot.jpg");
  await expect(
    page.getByRole("heading", { name: "A few things I've built" }),
  ).toHaveCount(0);
  const exploreWorkLink = page.getByRole("link", { name: "Explore my work" });
  await expect(exploreWorkLink).toHaveAttribute("href", "/projects/");
  await expect(exploreWorkLink.locator("svg.lucide-folder-open")).toHaveCount(
    1,
  );
  const emailLinks = page.getByRole("link", {
    name: "alex.m.bertrand@gmail.com",
  });
  await expect(emailLinks).toHaveCount(1);
  await expect(emailLinks).toHaveAttribute(
    "href",
    "mailto:alex.m.bertrand@gmail.com",
  );
  await expect(emailLinks).toHaveCSS("font-size", "20px");
  await expect(emailLinks).toHaveCSS("margin-top", "16px");
  await expect(emailLinks).toHaveCSS("text-decoration-line", "underline");
  await expect(
    page.getByRole("heading", { name: "Let's talk about what's next." }),
  ).toHaveCSS("text-align", "center");
  const contactSection = page.locator("#contact");
  const linkedInLink = contactSection.getByRole("link", {
    name: "linkedin.com/in/alex-bertrand/",
  });
  await expect(linkedInLink).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/alex-bertrand/",
  );
  await expect(linkedInLink).toHaveAttribute("target", "_blank");
  await expect(linkedInLink.locator('svg[aria-hidden="true"]')).toHaveCount(1);
  const githubLink = contactSection.getByRole("link", {
    name: "github.com/ambertrand",
  });
  await expect(githubLink).toHaveAttribute(
    "href",
    "https://github.com/ambertrand",
  );
  await expect(githubLink).toHaveAttribute("target", "_blank");
  await expect(githubLink.locator('svg[aria-hidden="true"]')).toHaveCount(1);
  const footerProfiles = page.getByRole("navigation", {
    name: "Professional profiles",
  });
  await expect(
    footerProfiles.getByRole("link", { name: /^LinkedIn/ }),
  ).toHaveAttribute("href", "https://www.linkedin.com/in/alex-bertrand/");
  await expect(
    footerProfiles.getByRole("link", { name: /^GitHub/ }),
  ).toHaveAttribute("href", "https://github.com/ambertrand");
  const interestsSection = page.getByRole("region", {
    name: "What keeps me curious",
  });
  await expect(interestsSection.getByRole("heading")).toHaveCSS(
    "text-align",
    "center",
  );
  await expect(interestsSection.getByRole("list")).toHaveCSS(
    "justify-content",
    "center",
  );
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  const mobileNavigation = page.getByRole("navigation", {
    name: "Mobile navigation",
  });
  await expect(mobileNavigation).toBeVisible();
  await expect(mobileNavigation.getByRole("link")).toHaveText([
    "Experience",
    "Expertise",
    "About",
    "Contact",
    "Projects",
    "Résumé",
  ]);
  await expect(
    mobileNavigation.getByRole("link", { name: "Contact", exact: true }),
  ).toHaveAttribute("href", "/#contact");
  await mobileNavigation
    .getByRole("link", { name: "Contact", exact: true })
    .click();
  await expect(page).toHaveURL(/\/#contact$/);
  await expect(
    page.getByRole("heading", { name: "Let's talk about what's next." }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page.getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/#about$/);
  await expect(
    page.getByRole("heading", { name: "A little about how I work" }),
  ).toBeVisible();
  const aboutSection = page.locator("#about");
  await expect(aboutSection.locator("p")).toHaveCount(4);
  await expect(aboutSection.locator("p").nth(1)).toHaveText(
    "Full-Stack Software Engineer with 5 years of experience designing, developing, and modernizing scalable web applications across frontend and backend systems. My work spans TypeScript, React, Angular, Node.js, Python, and AWS.",
  );
  await expect(aboutSection.locator("p").nth(2)).toHaveText(
    "I’ve modernized legacy applications, developed serverless services, worked on AWS infrastructure, and helped diagnose production issues.",
  );
  await expect(aboutSection.locator("p").nth(3)).toHaveText(
    "Outside of engineering, I’m a former collegiate alpine ski racer and enjoy golf, running, cycling, and travel. I studied Recreation Management & Policy at the University of New Hampshire, with a minor in Business Administration. I also completed UNH Coding Boot Camp’s Full-Stack Development Certificate and am an Umbraco Certified Master.",
  );
  await expect(
    aboutSection.getByRole("heading", { name: "Engineering philosophy" }),
  ).toHaveCount(0);

  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page.getByRole("link", { name: "Expertise" }).click();
  await expect(page).toHaveURL(/\/#expertise$/);
  await expect(
    page.getByRole("heading", { name: "Tools and technologies" }),
  ).toBeVisible();
  const frontendTechnologies = page.getByRole("list", {
    name: "Front End technologies",
  });
  await expect(frontendTechnologies.locator('[data-slot="badge"]')).toHaveCount(
    8,
  );

  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page.getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL(/\/#experience$/);
  await expect(
    page.getByText(
      "Engineered secure authentication and account-management workflows, including role-based access controls, domain whitelisting, automated organization association, and NIST-aligned password security.",
    ),
  ).toBeVisible();

  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("the résumé page, download link, and PDF remain available", async ({
  page,
  request,
}) => {
  await page.goto("/resume/");
  await expect(
    page.getByRole("heading", { name: "Alexander M. Bertrand" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Professional Summary" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "The ATOM Group – Portsmouth, NH" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Full-Stack Software Engineer with 5 years of experience designing, developing, and modernizing scalable web applications across frontend and backend systems.",
      { exact: false },
    ),
  ).toBeVisible();
  const resumeDownload = page.getByRole("link", {
    name: "Download resume",
  });
  await expect(resumeDownload).toHaveAttribute(
    "href",
    "https://docs.google.com/document/d/1a9UCk6vRVvqXSq5vu7NFlonIkJSpCcX1dwlFVhdbV5U/export?format=pdf",
  );
  const pdfResponse = await request.get(
    "/resume/Alexander_Bertrand_resume.pdf",
  );
  expect(pdfResponse.status()).toBe(200);
  expect(pdfResponse.headers()["content-type"]).toContain("application/pdf");
});

test("projects stays a separate page and its navigation returns to home sections", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/projects/");
  await expect(page.getByRole("heading", { name: "Projects" })).toBeVisible();

  const mainNavigation = page.getByRole("navigation", {
    name: "Main navigation",
  });
  await expect(mainNavigation.locator('li[aria-hidden="true"]')).toHaveCount(1);
  await expect(mainNavigation.getByRole("link")).toHaveText([
    "Experience",
    "Expertise",
    "About",
    "Contact",
    "Projects",
    "Résumé",
  ]);
  await expect(
    mainNavigation.getByRole("link", { name: "Projects" }),
  ).toHaveAttribute("data-variant", "outline");
  await expect(
    mainNavigation.getByRole("link", { name: "Résumé" }),
  ).toHaveAttribute("data-variant", "outline");
  await expect(
    mainNavigation.getByRole("link", { name: "Contact" }),
  ).not.toHaveAttribute("data-variant");

  await mainNavigation.getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/#about$/);
  await expect(
    page.getByRole("heading", { name: "A little about how I work" }),
  ).toBeVisible();

  await mainNavigation
    .getByRole("link", { name: "Contact", exact: true })
    .click();
  await expect(page).toHaveURL(/\/#contact$/);
  await expect(
    page.getByRole("link", { name: "alex.m.bertrand@gmail.com" }),
  ).toHaveAttribute("href", "mailto:alex.m.bertrand@gmail.com");
});

test("the navigation divider meets non-text contrast in both themes", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  const divider = page.locator(
    'header nav[aria-label="Main navigation"] li[aria-hidden="true"] span',
  );
  const readContrast = () =>
    divider.evaluate((element) => {
      const header = element.closest("header");
      if (!header) {
        throw new Error("Navigation divider is outside the site header");
      }

      const parseRgb = (color: string): [number, number, number] => {
        const values = color.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/);
        if (!values) {
          throw new Error(`Unexpected computed color: ${color}`);
        }
        return [Number(values[1]), Number(values[2]), Number(values[3])];
      };
      const toLinear = (value: number) => {
        const channel = value / 255;
        return channel <= 0.04045
          ? channel / 12.92
          : ((channel + 0.055) / 1.055) ** 2.4;
      };
      const luminance = ([red, green, blue]: [number, number, number]) =>
        0.2126 * toLinear(red) +
        0.7152 * toLinear(green) +
        0.0722 * toLinear(blue);

      const dividerStyle = getComputedStyle(element);
      const alpha = Number(dividerStyle.opacity);
      const [red, green, blue] = parseRgb(dividerStyle.backgroundColor);
      const background = parseRgb(getComputedStyle(header).backgroundColor);
      const composite: [number, number, number] = [
        red * alpha + background[0] * (1 - alpha),
        green * alpha + background[1] * (1 - alpha),
        blue * alpha + background[2] * (1 - alpha),
      ];
      const dividerLuminance = luminance(composite);
      const backgroundLuminance = luminance(background);
      const lighter = Math.max(dividerLuminance, backgroundLuminance);
      const darker = Math.min(dividerLuminance, backgroundLuminance);

      return (lighter + 0.05) / (darker + 0.05);
    });

  expect(await readContrast()).toBeGreaterThanOrEqual(3);
  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  expect(await readContrast()).toBeGreaterThanOrEqual(3);
});

test("the homepage fits mobile and tablet widths without horizontal scrolling", async ({
  page,
}) => {
  for (const width of [320, 768]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");

    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
  }
});

test("removed section routes and unknown paths return the static not-found page", async ({
  page,
}) => {
  for (const path of ["/about/", "/experience/", "/not-a-published-route/"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "Page not found" }),
    ).toBeVisible();
  }
});
