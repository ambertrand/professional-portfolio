import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Alex Bertrand | Full-Stack Engineer",
    short_name: "Alex Bertrand",
    description: "Professional portfolio of Alex Bertrand.",
    start_url: "/",
    background_color: "#FAF9F6",
    theme_color: "#426B59",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
