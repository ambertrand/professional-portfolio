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

  it("includes dated experience entries with contribution details", () => {
    expect(experience.length).toBeGreaterThan(0);
    for (const role of experience) {
      expect(role.company).not.toBe("");
      expect(role.role).not.toBe("");
      expect(role.dates).not.toBe("");
      expect(role.contributions.length).toBeGreaterThan(0);
    }
  });
});
