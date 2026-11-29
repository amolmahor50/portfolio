import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots() {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
            },
            {
                userAgent: [
                    "GPTBot",
                    "OAI-SearchBot",
                    "ClaudeBot",
                    "PerplexityBot",
                    "Google-Extended",
                ],
                allow: "/",
            },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}
