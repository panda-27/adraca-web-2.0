import { MetadataRoute } from "next";

/**
 * Robots.txt configuration for Adraca Engineering Platform
 * Allows all crawlers to index the site
 */
export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: "/api/",
        },
        sitemap: "https://www.adraca.com/sitemap.xml",
    };
}
