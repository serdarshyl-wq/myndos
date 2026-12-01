import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { PAGES, SITE_URL } from "@/lib/seo";

// Every page of the site, dated by the build: cached for as long as Next
// keeps anything (cacheLife "max"), so the date is not each request's.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");
  const lastModified = new Date();
  return Object.values(PAGES).map(({ path }) => ({ url: `${SITE_URL}${path}`, lastModified }));
}
