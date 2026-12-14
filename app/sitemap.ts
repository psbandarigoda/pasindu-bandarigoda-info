import type { MetadataRoute } from "next";
import { sortedInsights } from "@/lib/insights";
import { absoluteUrl } from "@/lib/site";

const SITE_UPDATED = "2026-12-14";

const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/expertise", priority: 0.9, changeFrequency: "monthly" },
    { path: "/track-record", priority: 0.85, changeFrequency: "monthly" },
    { path: "/ventures", priority: 0.7, changeFrequency: "monthly" },
    { path: "/insights", priority: 0.9, changeFrequency: "weekly" },
    { path: "/research", priority: 0.6, changeFrequency: "monthly" },
    { path: "/connect", priority: 0.7, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        ...pages.map((page) => ({
            url: absoluteUrl(page.path),
            lastModified: SITE_UPDATED,
            changeFrequency: page.changeFrequency,
            priority: page.priority,
        })),
        ...sortedInsights.map((insight) => ({
            url: absoluteUrl(insight.href),
            lastModified: insight.updated,
            changeFrequency: "monthly" as const,
            priority: 0.8,
        })),
    ];
}
