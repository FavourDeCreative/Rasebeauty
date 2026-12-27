import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/about", "/contact", "/privacy-policy"];

  return pages.map((path) => ({ url: `${SITE_URL}${path}` }));
}
