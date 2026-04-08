import { tools } from "@/lib/tools";

export default function sitemap() {
  const siteUrl = process.env.SITE_URL || "https://traceqube.publicvm.com";

  const staticPages = ["", "/tools", "/blog", "/about", "/contact", "/privacy-policy", "/terms"];

  return [
    ...staticPages.map((path) => ({
      url: `${siteUrl}${path}`,
      lastModified: new Date()
    })),
    ...tools.map((tool) => ({
      url: `${siteUrl}/tools/${tool.slug}`,
      lastModified: new Date()
    }))
  ];
}