export const siteUrl = "https://www.alex-bertrand.com";

export function canIndexSite() {
  return process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";
}
