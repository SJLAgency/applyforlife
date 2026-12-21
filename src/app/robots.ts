import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/uw-tool",
    },
    sitemap: "https://www.applyforlife.com/sitemap.xml",
  };
}
