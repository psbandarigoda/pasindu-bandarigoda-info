import Link from "next/link";
import { categoryLabel, formatDate, type Insight } from "@/lib/insights";

type InsightListProps = {
    items: Insight[];
    featureFirst?: boolean;
    headingLevel?: "h2" | "h3";
};

export function InsightList({ items, featureFirst = false, headingLevel = "h3" }: InsightListProps) {
    const Heading = headingLevel;

    return (
        <ul className="insight-list">
            {items.map((item, index) => (
                <li
                    key={item.slug}
                    className={`insight-item${featureFirst && index === 0 ? " insight-item--featured" : ""}`}
                >
                    <p className="insight-meta">
                        <span>{item.format}</span>
                        <span>{item.categories.map(categoryLabel).join(", ")}</span>
                        <span>
                            <time dateTime={item.published}>{formatDate(item.published)}</time>
                        </span>
                        <span>{item.readingMinutes} min read</span>
                    </p>
                    <Heading className="insight-title">
                        <Link href={item.href}>{item.title}</Link>
                    </Heading>
                    <p className="insight-description">{item.description}</p>
                </li>
            ))}
        </ul>
    );
}
