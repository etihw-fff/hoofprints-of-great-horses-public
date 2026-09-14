import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",

      // robots.txtはCrawlerへの指示であり、Access controlの代わりにはなりません。
      disallow: ["/api/"],
    },
  };
}
