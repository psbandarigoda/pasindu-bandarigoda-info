import { ArticleLayout } from "@/components/ArticleLayout";
import type { TocItem } from "@/components/ArticleToc";
import { categoryLabel, getInsight } from "@/lib/insights";
import { pageMetadata } from "@/lib/metadata";

const slug = "ai-strategy-business-architecture";
const insight = getInsight(slug);

export const metadata = pageMetadata({
    title: "Why AI Strategy Must Begin With Business Architecture",
    description:
        "AI adoption should start with how the organization actually operates - processes, decisions, people, data, and architecture - before selecting tools.",
    path: insight.href,
    type: "article",
    publishedTime: insight.published,
    modifiedTime: insight.updated,
    section: categoryLabel(insight.categories[0]),
    tags: insight.keywords,
});

const toc: TocItem[] = [
    { id: "the-wrong-first-question", label: "The wrong first question" },
    { id: "what-business-architecture-means-here", label: "What “business architecture” means here" },
    { id: "ai-must-fit-human-and-operational-systems", label: "AI must fit human and operational systems" },
    { id: "implications-for-leaders", label: "Implications for technology and business leaders" },
    { id: "a-practical-sequence", label: "A practical sequence" },
    { id: "article-faq-heading", label: "Questions worth asking" },
];

export default function ArticlePage() {
    return (
        <ArticleLayout slug={slug} toc={toc}>
            <section className="article-summary" aria-label="Summary">
                <h2>Summary</h2>
                <p>
                    AI adoption should begin with the business outcome and the operating system of the
                    organization - processes, decisions, information, people, capabilities, data, and
                    architecture - not vendor roadmaps. Define what needs to improve and how work actually
                    functions before selecting tools.
                </p>
            </section>

            <h2 id="the-wrong-first-question">The wrong first question</h2>
            <p>
                Teams are often asked: <em>Which AI platform should we buy?</em>
            </p>
            <p>
                A better first question is: <em>Where does work actually happen - and where is the real
                constraint?</em>
            </p>
            <p>
                When AI strategy is disconnected from how the organization operates, the result is familiar:
                pilots that do not scale, duplicated data infrastructure, and technology risk without system
                improvement.
            </p>

            <h2 id="what-business-architecture-means-here">What “business architecture” means here</h2>
            <p>
                Business architecture is the map of how an organization creates and delivers value -
                capabilities, processes, information flows, decision rights, and the software that supports
                them. That map is the system boundary: it shows where AI can help, and where it mainly adds
                cost and complexity.
            </p>
            <ul>
                <li>Which decisions are high-value and information-rich?</li>
                <li>Where are bottlenecks process, people, data, or architecture - rather than model quality?</li>
                <li>Where should AI assist, recommend, or automate - and where must humans retain authority?</li>
                <li>What governance is needed for trust, risk, and operational reality?</li>
            </ul>

            <h2 id="ai-must-fit-human-and-operational-systems">AI must fit human and operational systems</h2>
            <p>
                Technology works inside human systems. AI that ignores cognitive load, trust, automation
                bias, and existing workflows will struggle even when the model is technically strong.
            </p>
            <p>
                A technically correct solution can still be the wrong system decision.
            </p>
            <p>
                Before automating a process, ask whether the process itself should change. Improving one
                component - a chatbot, a model, a dashboard - does not necessarily improve the whole system.
            </p>

            <h2 id="implications-for-leaders">Implications for technology and business leaders</h2>
            <p>
                Translate AI capability into operating-model language. Clarify what to integrate, centralize,
                or leave independent before model selection. Treat AI readiness as a systems question - not a
                marketing checkbox.
            </p>

            <h2 id="a-practical-sequence">A practical sequence</h2>
            <ol>
                <li>Understand the objective and operating context</li>
                <li>Map processes, decisions, information flows, people, and systems</li>
                <li>Find the real constraint - process, data, architecture, or judgment</li>
                <li>Decide where AI assists, recommends, or automates - and where humans retain authority</li>
                <li>Design architecture and governance around that model</li>
                <li>Run bounded experiments tied to system outcomes</li>
                <li>Scale only where the operating model can absorb the change</li>
            </ol>

            <blockquote>
                AI is not a strategy. It is an instrument applied inside a system that must be understood
                before the technology is chosen.
            </blockquote>

            <section className="article-faq" aria-labelledby="article-faq-heading">
                <h2 id="article-faq-heading">Questions worth asking</h2>
                <article className="faq-item">
                    <h3>Why start with business architecture?</h3>
                    <p>
                        Because AI initiatives fail when disconnected from processes, decision rights, data
                        ownership, human judgment, and measurable operating outcomes.
                    </p>
                </article>
                <article className="faq-item">
                    <h3>Who should own AI strategy?</h3>
                    <p>
                        Shared ownership across business, technology, and governance - supported by
                        architecture that can hold the operating model together.
                    </p>
                </article>
            </section>
        </ArticleLayout>
    );
}
