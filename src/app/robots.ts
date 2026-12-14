import type { MetadataRoute } from "next";
import { canIndexSite, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const indexable = canIndexSite();

  return {
    rules: {
      userAgent: "*",
      ...(indexable ? { allow: "/" } : { disallow: "/" }),
    },
    sitemap: new URL("/sitemap.xml", siteUrl).toString(),
  };
}
