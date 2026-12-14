export type ProjectStatus = "In development" | "Completed";

export type ProjectLink = string | { disabled: true };

export type FeaturedProject = {
  slug: string;
  title: string;
  summary: string;
  status: ProjectStatus;
  technologies: readonly string[];
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  links?: {
    source?: string;
    live?: ProjectLink;
  };
};

const littlePlansAroundHere = {
  slug: "little-plans-around-here",
  title: "Little Plans Around Here",
  summary:
    "Discover kid-friendly events and activities near you in Seacoast NH & ME.",
  status: "Completed",
  technologies: ["Next.js", "TypeScript", "Playwright", "Supabase"],
  image: {
    src: "/images/little-plans-screenshot.webp",
    alt: "Little Plans Around Here homepage for family-friendly activities in Seacoast Maine and New Hampshire.",
    width: 1485,
    height: 768,
  },
  links: {
    source: "https://github.com/Alpine-Tech-Devs/local-eye",
    live: "https://www.littleplansaroundhere.com",
  },
} satisfies FeaturedProject;

const lastMiles = {
  slug: "last-miles",
  title: "Last Miles",
  summary:
    "A running-shoe analytics product currently in development. More details will be added as the product takes shape.",
  status: "In development",
  technologies: ["Next.js", "TypeScript", "Playwright", "Supabase"],
  image: {
    src: "/images/last-miles-placeholder.webp",
    alt: "Runner's legs and shoes moving along a road.",
    width: 1152,
    height: 768,
  },
  links: {
    source: "https://github.com/ambertrand/last-miles",
    live: { disabled: true },
  },
} satisfies FeaturedProject;

export const projectsPageProjects: readonly FeaturedProject[] = [
  littlePlansAroundHere,
  lastMiles,
];

export const featuredProjects = projectsPageProjects;
