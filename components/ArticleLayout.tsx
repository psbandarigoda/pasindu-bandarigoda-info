import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { identity } from "@/lib/brand";
import { categoryLabel, formatDate, getInsight, getRelatedInsights } from "@/lib/insights";
import { PROFILE_IMAGE, TOPMATE_URL, absoluteUrl } from "@/lib/site";
import { articleJsonLd } from "@/lib/structured-data";
import { ArrowLink, ExternalLabel } from "./ArrowLink";
import { ArticleToc, type TocItem } from "./ArticleToc";
import { Breadcrumbs } from "./Breadcrumbs";
import { InsightList } from "./InsightList";
import { JsonLd } from "./JsonLd";
import { ShareLinks } from "./ShareLinks";
import "@/styles/article.css";

type ArticleLayoutProps = {
    slug: string;
    toc: TocItem[];
    children: ReactNode;
};

export function ArticleLayout({ slug, toc, children }: ArticleLayoutProps) {
    const insight = getInsight(slug);
    const related = getRelatedInsights(slug);

    return (
        <>
            <JsonLd data={articleJsonLd(insight)} />
            <header className="article-hero">
                <div className="shell">
                    <Breadcrumbs
                        visible
                        crumbs={[
                            { name: "Home", path: "/" },
                            { name: "Insights", path: "/insights" },
                            { name: insight.title, path: insight.href },
                        ]}
                    />
                    <div className="article-kicker">
                        <p className="eyebrow">{insight.format}</p>
                        <ul className="article-categories" aria-label="Categories">
                            {insight.categories.map((category) => (
                                <li key={category}>{categoryLabel(category)}</li>
                            ))}
                        </ul>
                    </div>
                    <h1 className="article-title" id="article-title">
                        {insight.title}
                    </h1>
                    <p className="article-deck">{insight.description}</p>
                    <div className="article-byline">
                        <span className="article-author">
                            <Image src={PROFILE_IMAGE} alt="" width={40} height={40} />
                            <span>
                                <span className="sr-only">Written by </span>
                                {identity.name}
                            </span>
                        </span>
                        <span className="article-byline-meta">
                            <time dateTime={insight.published}>{formatDate(insight.published)}</time>
                            <span>{insight.readingMinutes} min read</span>
                        </span>
                    </div>
                </div>
            </header>

            <div className="shell article-layout">
                <div className="article-toc-wrap">
                    {toc.length > 0 && (
                        <>
                            <p className="article-toc-title" id="article-toc-title">
                                Contents
                            </p>
                            <ArticleToc items={toc} />
                        </>
                    )}
                </div>

                <div className="article-main">
                    <article className="article-body" aria-labelledby="article-title">
                        {children}
                    </article>

                    <div className="article-end">
                        <ShareLinks url={absoluteUrl(insight.href)} title={insight.title} />

                        <aside className="author-box" aria-labelledby="author-box-name">
                            <Image src={PROFILE_IMAGE} alt="" width={72} height={72} />
                            <div>
                                <h2 className="author-box-name" id="author-box-name">
                                    {identity.name}
                                </h2>
                                <p className="author-box-title">{identity.title}</p>
                                <p>
                                    Helps leaders solve complex problems and make technology a strategic investment.
                                    Founder &amp; Director of nZO Innovations (Pvt) Ltd, with emerging research in
                                    Enterprise Decision Intelligence.
                                </p>
                                <div className="btn-group">
                                    <Link className="btn btn-primary" href="/connect">
                                        Discuss a Problem
                                    </Link>
                                    <a className="btn btn-secondary" href={TOPMATE_URL} target="_blank" rel="noopener noreferrer">
                                        Schedule a conversation
                                        <ExternalLabel />
                                    </a>
                                </div>
                            </div>
                        </aside>

                        {related.length > 0 && (
                            <section className="related" aria-labelledby="related-title">
                                <h2 className="related-title" id="related-title">
                                    Related insights
                                </h2>
                                <InsightList items={related} />
                                <div className="section-footer">
                                    <ArrowLink href="/insights">All insights</ArrowLink>
                                </div>
                            </section>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
