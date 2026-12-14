"use client";

import { useEffect, useState } from "react";

export type TocItem = {
    id: string;
    label: string;
};

export function ArticleToc({ items }: { items: TocItem[] }) {
    const [activeId, setActiveId] = useState<string | null>(null);

    useEffect(() => {
        const headings = items
            .map((item) => document.getElementById(item.id))
            .filter((heading): heading is HTMLElement => heading !== null);

        if (headings.length === 0) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const entering = entries.find((entry) => entry.isIntersecting);
                if (entering) {
                    setActiveId(entering.target.id);
                }
            },
            { rootMargin: "-90px 0px -70% 0px" },
        );

        headings.forEach((heading) => observer.observe(heading));
        return () => observer.disconnect();
    }, [items]);

    return (
        <nav id="article-toc" aria-labelledby="article-toc-title">
            {items.map((item) => (
                <a key={item.id} href={`#${item.id}`} aria-current={activeId === item.id ? "true" : undefined}>
                    {item.label}
                </a>
            ))}
        </nav>
    );
}
