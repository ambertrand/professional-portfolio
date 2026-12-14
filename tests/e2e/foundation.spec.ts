import { expect, test } from "@playwright/test";

test("the homepage sections and navigation work on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  await expect(
    page.getByRole("link", { name: "AB, Alex Bertrand home" }),
  ).toHaveText("AB");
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
  ).toHaveAttribute("src", "/images/headshot_2026.webp");
  await expect(
    page.getByRole("img", { name: "Portrait of Alex Bertrand" }),
  ).toHaveJSProperty("naturalWidth", 768);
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
    "Expertise",
    "Experience",
    "About",
    "Contact",
    "Projects",
    "Resume",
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
  const aboutParagraphs = aboutSection.locator("div.space-y-4 > p");
  await expect(aboutParagraphs).toHaveCount(4);
  await expect(aboutParagraphs.nth(0)).toHaveText(
    "I'm a full-stack software engineer with five years of experience designing, developing, and modernizing web applications and cloud-based systems. I enjoy solving complex problems, turning ideas into practical solutions, and building software that is reliable, scalable, and intuitive for the people who use it. My technical experience spans TypeScript, React, Angular, Node.js, C#, Python, PHP and AWS, allowing me to contribute across the entire software development lifecycle.",
  );
  await expect(aboutParagraphs.nth(1)).toHaveText(
    "Throughout my career, I've had the opportunity to modernize legacy applications, engineer secure authentication systems, develop serverless backend services, migrate production cloud infrastructure, and integrate product analytics. What I enjoy most about software engineering is the combination of creativity, analytical thinking, and continuous learning. I'm particularly drawn to opportunities where I can take ownership of technical challenges, collaborate with others, and build meaningful solutions that deliver lasting value.",
  );
  await expect(aboutParagraphs.nth(2)).toHaveText(
    "My path into software engineering was somewhat unconventional. I graduated from the University of New Hampshire with a degree in Recreation Management and Policy and a minor in Business Administration. I later pursued my interest in technology by completing UNH's Coding Boot Camp, earning a Full-Stack Development Certificate. I'm also an Umbraco Certified Master.",
  );
  await expect(aboutParagraphs.nth(3)).toHaveText(
    "Outside of engineering, I'm a former collegiate alpine ski racer with a passion for running, cycling, golf, and travel. My love of endurance sports has even taken me to Sydney, Australia, twice to run marathons. Whether I'm training for a race, exploring a new destination, or learning a new technology, I enjoy challenging myself and finding opportunities to grow. The discipline, adaptability, and perseverance I've developed through athletics are qualities I also bring to my work as a software engineer.",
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
      "Designed and built secure authentication and account management workflows with role-based access controls and NIST-aligned password security.",
    ),
  ).toBeVisible();

  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("page metadata and crawl files are generated for the canonical site", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Alex Bertrand | Full-Stack Engineer");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://www.alex-bertrand.com/",
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://www.alex-bertrand.com/images/og-image.png",
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );

  await page.goto("/projects/");
  await expect(page).toHaveTitle("Projects | Alex Bertrand");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://www.alex-bertrand.com/projects/",
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://www.alex-bertrand.com/images/og-image.png",
  );

  const robotsResponse = await page.request.get(
    new URL("/robots.txt", page.url()).toString(),
  );
  await expect(robotsResponse).toBeOK();
  expect(await robotsResponse.text()).toContain("Disallow: /");
  expect(await robotsResponse.text()).toContain(
    "Sitemap: https://www.alex-bertrand.com/sitemap.xml",
  );

  const sitemapResponse = await page.request.get(
    new URL("/sitemap.xml", page.url()).toString(),
  );
  await expect(sitemapResponse).toBeOK();
  expect(await sitemapResponse.text()).toContain(
    "<loc>https://www.alex-bertrand.com/resume/</loc>",
  );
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

test("site icons and mobile manifest assets are linked and served", async ({
  page,
  request,
}) => {
  await page.goto("/");

  await expect(
    page.locator('head link[rel="icon"][href*="favicon.ico"]'),
  ).toHaveCount(1);
  await expect(
    page.locator('head link[rel="icon"][href*="icon.svg"]'),
  ).toHaveCount(1);
  await expect(page.locator('head link[rel="apple-touch-icon"]')).toHaveCount(
    1,
  );
  await expect(page.locator('head link[rel="manifest"]')).toHaveAttribute(
    "href",
    "/manifest.webmanifest",
  );

  for (const path of [
    "/favicon.ico",
    "/icon.svg",
    "/apple-icon.png",
    "/icon-192.png",
    "/icon-512.png",
  ]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
  }

  const manifestResponse = await request.get("/manifest.webmanifest");
  expect(manifestResponse.status()).toBe(200);
  const manifest = await manifestResponse.json();
  expect(manifest.icons).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ src: "/icon-192.png", sizes: "192x192" }),
      expect.objectContaining({ src: "/icon-512.png", sizes: "512x512" }),
    ]),
  );
});

test("projects stays a separate page and its navigation returns to home sections", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/projects/");
  await expect(
    page.getByRole("heading", { name: "Projects", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Selected projects", level: 2 }),
  ).toHaveCount(1);
  await expect(
    page.getByRole("heading", { name: "Little Plans Around Here" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Last Miles" })).toBeVisible();
  await expect(page.locator("#main-content [data-slot='card']")).toHaveCount(3);
  const littlePlansCard = page
    .locator("#main-content [data-slot='card']")
    .filter({
      has: page.getByRole("heading", { name: "Little Plans Around Here" }),
    });
  const littlePlansScreenshot = littlePlansCard.getByRole("img", {
    name: "Little Plans Around Here homepage for family-friendly activities in Seacoast Maine and New Hampshire.",
  });
  await expect(littlePlansScreenshot).toBeVisible();
  await expect(littlePlansScreenshot).toHaveAttribute(
    "src",
    "/images/little-plans-screenshot.webp",
  );
  await expect(littlePlansScreenshot).toHaveJSProperty("naturalWidth", 1100);
  await expect(
    page.getByRole("heading", { name: "Password Generator" }),
  ).toHaveCount(0);
  await expect(page.getByText("In development", { exact: true })).toHaveCount(
    1,
  );
  await expect(page.getByText("Completed", { exact: true })).toHaveCount(1);
  const lastMilesCard = page
    .locator("#main-content [data-slot='card']")
    .filter({ has: page.getByRole("heading", { name: "Last Miles" }) });
  const disabledLiveProject = lastMilesCard.locator('[aria-disabled="true"]');
  await expect(disabledLiveProject).toContainText("Live project");
  await expect(disabledLiveProject).toHaveAttribute("aria-disabled", "true");
  await expect(disabledLiveProject).toHaveCSS("opacity", "0.6");
  await expect(
    lastMilesCard.getByRole("link", { name: /Live project/ }),
  ).toHaveCount(0);
  const githubProjectsLink = page.getByRole("link", {
    name: /View all my work on GitHub/,
  });
  await expect(githubProjectsLink.locator("p").first()).toHaveText(
    "View all my work on GitHub",
  );
  await expect(githubProjectsLink.locator("p").nth(1)).toHaveText(
    "github.com/ambertrand",
  );
  const githubCard = githubProjectsLink.locator("[data-slot='card']");
  await expect(githubCard).toBeVisible();
  await expect(githubCard.locator("[data-slot='card-footer']")).toHaveCount(0);
  await expect(githubProjectsLink).toHaveAttribute(
    "href",
    "https://github.com/ambertrand",
  );
  await expect(githubProjectsLink).toHaveAttribute("target", "_blank");
  await expect(githubProjectsLink).toHaveAttribute(
    "rel",
    "noopener noreferrer",
  );
  const alignment = await githubCard.evaluate((card) => {
    const icon = card.querySelector("svg.lucide-folder-open");
    const content = card.querySelector('[data-slot="card-content"]');
    if (!icon || !content) {
      throw new Error("The GitHub card is missing its icon or content.");
    }

    const cardRect = card.getBoundingClientRect();
    const iconRect = icon.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    return {
      cardCenterX: cardRect.left + cardRect.width / 2,
      iconCenterX: iconRect.left + iconRect.width / 2,
      cardCenterY: cardRect.top + cardRect.height / 2,
      contentCenterY: contentRect.top + contentRect.height / 2,
    };
  });
  expect(Math.abs(alignment.iconCenterX - alignment.cardCenterX)).toBeLessThan(
    1,
  );
  expect(
    Math.abs(alignment.contentCenterY - alignment.cardCenterY),
  ).toBeLessThan(2);
  const defaultBorderColor = await githubCard.evaluate(
    (card) => getComputedStyle(card).borderTopColor,
  );
  await githubProjectsLink.hover();
  await expect
    .poll(() =>
      githubCard.evaluate((card) => getComputedStyle(card).borderTopColor),
    )
    .not.toBe(defaultBorderColor);

  for (const width of [320, 375, 768]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
  }
  await page.setViewportSize({ width: 1280, height: 900 });

  const mainNavigation = page.getByRole("navigation", {
    name: "Main navigation",
  });
  await expect(mainNavigation.locator('li[aria-hidden="true"]')).toHaveCount(1);
  await expect(mainNavigation.getByRole("link")).toHaveText([
    "Expertise",
    "Experience",
    "About",
    "Contact",
    "Projects",
    "Resume",
  ]);
  await expect(
    mainNavigation.getByRole("link", { name: "Projects" }),
  ).toHaveAttribute("data-variant", "outline");
  await expect(
    mainNavigation.getByRole("link", { name: "Resume" }),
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
