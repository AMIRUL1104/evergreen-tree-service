import { siteConfig } from "@/config/siteConfig";

export default function sitemap() {
  return ["", "/services", "/gallery", "/reviews", "/contact"].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
  }));
}
