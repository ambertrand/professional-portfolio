import { describe, expect, it } from "vitest";
import { experience } from "@/data/experience";
import { featuredProjects } from "@/data/projects";

describe("portfolio content", () => {
  it("uses unique project slugs and secure external links", () => {
    const slugs = featuredProjects.map(({ slug }) => slug);

    expect(new Set(slugs).size).toBe(slugs.length);
    for (const project of featuredProjects) {
      expect(project.links.source).toMatch(/^https:\/\//);
      expect(project.links.live).toMatch(/^https:\/\//);
      expect(project.technologies.length).toBeGreaterThan(0);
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
