import { describe, expect, it } from "vitest";
import { experience } from "@/data/experience";
import { featuredProjects, projectsPageProjects } from "@/data/projects";

describe("portfolio content", () => {
  it("uses unique project slugs and secure external links", () => {
    const slugs = featuredProjects.map(({ slug }) => slug);

    expect(featuredProjects).toHaveLength(2);
    expect(new Set(slugs).size).toBe(slugs.length);

    for (const project of featuredProjects) {
      expect(project.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      if (project.links?.source) {
        expect(project.links.source).toMatch(/^https:\/\//);
      }
      if (typeof project.links?.live === "string") {
        expect(project.links.live).toMatch(/^https:\/\//);
      }
    }
  });

  it("limits the projects page to Little Plans and Last Miles", () => {
    expect(projectsPageProjects.map(({ slug }) => slug)).toEqual([
      "little-plans-around-here",
      "last-miles",
    ]);

    const lastMilesProject = projectsPageProjects.find(
      ({ slug }) => slug === "last-miles",
    );
    expect(lastMilesProject?.title).toBe("Last Miles");
    expect(lastMilesProject?.status).toBe("In development");
    expect(lastMilesProject?.links?.source).toBe(
      "https://github.com/ambertrand/last-miles",
    );
    expect(lastMilesProject?.links?.live).toEqual({ disabled: true });
    expect(lastMilesProject?.image).toEqual({
      src: "/images/last-miles-placeholder.webp",
      alt: "Runner's legs and shoes moving along a road.",
      width: 1152,
      height: 768,
    });
    expect(lastMilesProject?.technologies).toEqual([
      "Next.js",
      "TypeScript",
      "Playwright",
      "Supabase",
    ]);
  });

  it("includes project titles and summaries", () => {
    for (const project of projectsPageProjects) {
      expect(project.title).not.toBe("");
      expect(project.summary).not.toBe("");
    }
  });

  it("includes experience highlights with icons and descriptions", () => {
    expect(experience.length).toBeGreaterThan(0);
    for (const { description, icon, title } of experience) {
      expect(icon).toBeDefined();
      expect(title).not.toBe("");
      expect(description).not.toBe("");
    }
  });
});
