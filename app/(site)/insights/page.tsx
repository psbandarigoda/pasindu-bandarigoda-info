import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { InsightList } from "@/components/InsightList";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { insightCategories, sortedInsights } from "@/lib/insights";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
    title: "Insights",
    description:
        "Articles and Technology Decision Briefs by Pasindu Bandarigoda on technology strategy, complex systems, technology investment, and AI and decision intelligence.",
    path: "/insights",
});

export default function InsightsPage() {
    return (
        <>
            <Breadcrumbs
                crumbs={[
                    { name: "Home", path: "/" },
                    { name: "Insights", path: "/insights" },
                ]}
            />
            <PageHero
                eyebrow="Insights"
                title="Thinking on technology, strategy and complex systems."
                lead="Articles and Technology Decision Briefs for leaders making technology decisions. Each piece starts from a business problem, not a technology trend."
            />

            <section className="section" aria-labelledby="latest-title">
                <div className="shell">
                    <SectionHeader id="latest-title" eyebrow="Published" title="Latest insights." />
                    <InsightList items={sortedInsights} featureFirst />
                </div>
            </section>

            <section className="section theme-sand" aria-labelledby="topics-title">
                <div className="shell split split--top">
                    <div>
                        <SectionHeader id="topics-title" eyebrow="Topics" title="What I write about." flush />
                        <ul className="topic-list mt-l">
                            {insightCategories.map((category) => (
                                <li key={category.id}>{category.label}</li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <SectionHeader id="brief-title" eyebrow="Format" title="Technology Decision Brief." flush />
                        <p className="section-intro mt-m">
                            Each brief examines one bounded problem: the decision, why the obvious answer may be wrong,
                            the system context, constraints, options, trade-offs, questions worth asking and a decision
                            principle. No universal prescriptions.
                        </p>
                    </div>
                </div>
            </section>

            <CtaBand
                title="Have a decision you would like to think through?"
                text="If one of these questions sounds familiar in your organization, a conversation is a good place to start."
                secondary={{ href: "/expertise", label: "Explore Expertise" }}
            />
        </>
    );
}
