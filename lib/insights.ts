export type InsightCategoryId =
    | "technology-strategy"
    | "business-technology"
    | "complex-systems"
    | "technology-investment"
    | "ai-decision-intelligence"
    | "business-models"
    | "product-venture-strategy"
    | "leadership-decision-making";

export const insightCategories: { id: InsightCategoryId; label: string }[] = [
    { id: "technology-strategy", label: "Technology Strategy" },
    { id: "business-technology", label: "Business & Technology" },
    { id: "complex-systems", label: "Complex Systems" },
    { id: "technology-investment", label: "Technology Investment" },
    { id: "ai-decision-intelligence", label: "AI & Decision Intelligence" },
    { id: "business-models", label: "Business Models" },
    { id: "product-venture-strategy", label: "Product & Venture Strategy" },
    { id: "leadership-decision-making", label: "Leadership & Decision-Making" },
];

export type Insight = {
    slug: string;
    href: string;
    title: string;
    description: string;
    format: "Technology Decision Brief" | "Insight";
    categories: InsightCategoryId[];
    published: string;
    updated: string;
    readingMinutes: number;
    keywords: string[];
};

/** Reading time is the article's word count at 220 words per minute. */
export const insights: Insight[] = [
    {
        slug: "is-technology-actually-the-problem",
        href: "/insights/technology-strategy/is-technology-actually-the-problem",
        title: "Is technology actually the problem?",
        description:
            "When results stall, the usual response is new software. Often the real constraint sits somewhere else - in the process, the decisions, the information, or how teams work together.",
        format: "Technology Decision Brief",
        categories: ["complex-systems", "technology-investment"],
        published: "2026-11-16",
        updated: "2026-11-16",
        readingMinutes: 4,
        keywords: ["Technology Strategy", "Technology Investment", "Complex Systems", "Systems Thinking", "Technology Decisions"],
    },
    {
        slug: "ai-strategy-business-architecture",
        href: "/insights/technology-strategy/ai-strategy-business-architecture",
        title: "Why AI strategy must begin with business architecture",
        description:
            "Organizations are under pressure to adopt AI. The common mistake is starting with models and platforms before understanding how work actually operates.",
        format: "Insight",
        categories: ["ai-decision-intelligence", "technology-strategy"],
        published: "2026-06-25",
        updated: "2026-06-25",
        readingMinutes: 2,
        keywords: ["AI Strategy", "Business Architecture", "Human-AI Systems", "Enterprise Systems", "Technology Decisions"],
    },
];

/** Planned topics. Never rendered publicly until written and approved. */
export const draftTopics: { title: string; category: InsightCategoryId; format: Insight["format"] }[] = [
    { title: "Why a broken process should not be automated", category: "complex-systems", format: "Technology Decision Brief" },
    { title: "When technical debt becomes a business constraint", category: "technology-investment", format: "Technology Decision Brief" },
    { title: "What should AI be allowed to decide?", category: "ai-decision-intelligence", format: "Technology Decision Brief" },
    { title: "What should remain human?", category: "ai-decision-intelligence", format: "Technology Decision Brief" },
    { title: "When integration is better than replacement", category: "complex-systems", format: "Technology Decision Brief" },
    { title: "When not to replace a legacy system", category: "technology-investment", format: "Technology Decision Brief" },
    { title: "What this architecture makes harder in three years", category: "complex-systems", format: "Technology Decision Brief" },
    { title: "Build vs buy is a capability decision", category: "technology-strategy", format: "Technology Decision Brief" },
    { title: "When custom software is justified", category: "technology-investment", format: "Technology Decision Brief" },
    { title: "How to evaluate vendor dependency", category: "technology-strategy", format: "Technology Decision Brief" },
    { title: "Human judgment in AI-assisted decisions", category: "leadership-decision-making", format: "Insight" },
    { title: "Technology decisions under uncertainty", category: "leadership-decision-making", format: "Insight" },
    { title: "Which assumption could make this recommendation wrong?", category: "leadership-decision-making", format: "Technology Decision Brief" },
    { title: "Why technology should be treated as a strategic investment", category: "technology-investment", format: "Insight" },
    { title: "Why many technology projects fail before implementation begins", category: "technology-strategy", format: "Insight" },
    { title: "Understanding a business as a complex system", category: "complex-systems", format: "Insight" },
    { title: "Technology decisions are business decisions", category: "business-technology", format: "Insight" },
    { title: "Moving from technology cost to business value", category: "technology-investment", format: "Insight" },
    { title: "Why AI adoption should begin with business problems", category: "ai-decision-intelligence", format: "Insight" },
    { title: "Building platform businesses in emerging markets", category: "business-models", format: "Insight" },
    { title: "Results as a Service and aligned partnerships", category: "business-models", format: "Insight" },
    { title: "Why outcome-based partnerships matter for SMEs", category: "product-venture-strategy", format: "Insight" },
    { title: "Strategic decision-making in complex organizations", category: "leadership-decision-making", format: "Insight" },
];

export const sortedInsights = [...insights].sort((a, b) => b.published.localeCompare(a.published));

export function getInsight(slug: string) {
    const insight = insights.find((item) => item.slug === slug);
    if (!insight) {
        throw new Error(`Unknown insight: ${slug}`);
    }
    return insight;
}

export function getRelatedInsights(slug: string, limit = 3) {
    const current = getInsight(slug);
    return sortedInsights
        .filter((item) => item.slug !== slug)
        .map((item) => ({
            item,
            shared: item.categories.filter((category) => current.categories.includes(category)).length,
        }))
        .sort((a, b) => b.shared - a.shared)
        .slice(0, limit)
        .map(({ item }) => item);
}

export function categoryLabel(id: InsightCategoryId) {
    return insightCategories.find((category) => category.id === id)?.label ?? id;
}

export function formatDate(iso: string) {
    return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
        new Date(`${iso}T00:00:00Z`),
    );
}
