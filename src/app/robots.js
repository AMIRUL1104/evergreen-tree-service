import { siteConfig } from "@/config/siteConfig";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin"] }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
