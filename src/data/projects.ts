export type ProjectStatus = "In development" | "Completed";

export type FeaturedProject = {
  slug: string;
  title: string;
  summary: string;
  status: ProjectStatus;
  technologies: readonly string[];
  links: {
    source: string;
    live?: string;
  };
};

export const featuredProjects: readonly FeaturedProject[] = [
  {
    slug: "little-plans-around-here",
    title: "Little Plans Around Here",
    summary: "Discover kid-friendly events and activities near you.",
    status: "In development",
    technologies: ["Next.js", "TypeScript", "Playwright", "Supabase"],
    links: {
      source: "https://github.com/Alpine-Tech-Devs/local-eye",
      live: "https://www.littleplansaroundhere.com",
    },
  },
  {
    slug: "password-generator",
    title: "Password Generator",
    summary: "Generate a random password based on the criteria selected.",
    status: "Completed",
    technologies: ["HTML", "CSS", "JavaScript", "Font Awesome"],
    links: {
      source: "https://github.com/ambertrand/PW-Generator",
      live: "https://ambertrand.github.io/PW-Generator/",
    },
  },
  {
    slug: "insect-game",
    title: "Insect Game",
    summary: "Test your skills at squashing all the bugs!",
    status: "Completed",
    technologies: ["HTML", "CSS", "JavaScript"],
    links: {
      source: "https://github.com/ambertrand/Insect-Game",
      live: "https://ambertrand.github.io/Insect-Game/",
    },
  },
];
