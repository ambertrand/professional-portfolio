import { afterEach, describe, expect, it, vi } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { canIndexSite } from "@/lib/site";
import nextConfig from "../../next.config";

describe("SEO configuration", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("includes only published pages in the sitemap", () => {
    expect(sitemap().map(({ url }) => url)).toEqual([
      "https://www.alex-bertrand.com/",
      "https://www.alex-bertrand.com/projects/",
      "https://www.alex-bertrand.com/resume/",
    ]);
  });

  it("keeps builds non-indexable unless explicitly enabled", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_INDEXABLE", "");

    expect(canIndexSite()).toBe(false);
    expect(robots().rules).toEqual({
      userAgent: "*",
      disallow: "/",
    });

    vi.stubEnv("NEXT_PUBLIC_SITE_INDEXABLE", "true");

    expect(canIndexSite()).toBe(true);
    expect(robots().rules).toEqual({
      userAgent: "*",
      allow: "/",
    });
  });

  it("allows inline theme initialization but not unsafe eval in the CSP", async () => {
    const rules = await nextConfig.headers?.();
    const headers = rules?.[0]?.headers;
    const contentSecurityPolicy = headers?.find(
      ({ key }) => key === "Content-Security-Policy",
    )?.value;

    expect(contentSecurityPolicy).toContain(
      "script-src 'self' 'unsafe-inline'",
    );
    expect(contentSecurityPolicy).not.toContain("unsafe-eval");
    expect(headers).toContainEqual({
      key: "X-Content-Type-Options",
      value: "nosniff",
    });
  });
});
