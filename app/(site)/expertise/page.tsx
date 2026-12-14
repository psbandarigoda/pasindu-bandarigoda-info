import { AudienceGrid } from "@/components/AudienceGrid";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { InvestmentComparisonDiagram } from "@/components/diagrams/InvestmentComparisonDiagram";
import { ProblemOutcomeDiagram } from "@/components/diagrams/ProblemOutcomeDiagram";
import { ExpertiseDetail } from "@/components/Expertise";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { nzoRelationship, objectivityNote } from "@/lib/brand";
import { advisoryPrinciples, engagements } from "@/lib/expertise";
import { frameworkNote } from "@/lib/frameworks";
import { pageMetadata } from "@/lib/metadata";
import { advisoryServiceJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({
    title: "Expertise",
    description:
        "Technology and business strategy, complex systems and architecture, AI and decision intelligence, and product and venture strategy: four areas where business and technology decisions meet.",
    path: "/expertise",
});

export default function ExpertisePage() {
    return (
        <>
            <Breadcrumbs
                crumbs={[
                    { name: "Home", path: "/" },
                    { name: "Expertise", path: "/expertise" },
                ]}
            />
            <JsonLd data={advisoryServiceJsonLd()} />
            <PageHero
                eyebrow="Expertise"
                title="Four areas where business and technology decisions meet."
                lead="Each area starts with a business problem. The work is to understand what is really driving it, and which decision will move the organization towards the outcome it needs."
            />

            <div className="section">
                <div className="shell">
                    <ExpertiseDetail />
                </div>
            </div>

            <section className="section theme-sand" aria-labelledby="audiences-title">
                <div className="shell">
                    <SectionHeader
                        id="audiences-title"
                        eyebrow="Who this is for"
                        title="Leaders who own the outcome of the decision."
                    />
                    <AudienceGrid />
                </div>
            </section>

            <section className="section theme-navy" id="approach" aria-labelledby="approach-title">
                <div className="shell">
                    <SectionHeader
                        id="approach-title"
                        eyebrow="Approach"
                        title="A guiding sequence from an unclear problem to a measurable result."
                    />
                    <ProblemOutcomeDiagram />
                    <div className="split split--top mt-l">
                        <div>
                            <h3 className="column-title">Principles behind the advice</h3>
                            <p className="note">{frameworkNote}</p>
                        </div>
                        <ul className="principle-list">
                            {advisoryPrinciples.map((principle) => (
                                <li key={principle}>{principle}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="section" aria-labelledby="investment-title">
                <div className="shell">
                    <SectionHeader
                        id="investment-title"
                        eyebrow="Investment thinking"
                        title="Define the value before choosing the technology."
                        intro="The same budget can be spent in two very different ways. The difference is what gets decided first."
                    />
                    <InvestmentComparisonDiagram />
                </div>
            </section>

            <section className="section theme-sand" id="engagements" aria-labelledby="engagements-title">
                <div className="shell">
                    <SectionHeader
                        id="engagements-title"
                        eyebrow="Engagements"
                        title="Ways to work together."
                        intro="Engagements are scoped around a specific decision or problem, so the effort matches what is at stake."
                    />
                    <div className="relationship mb-l">
                        <p>{nzoRelationship}</p>
                        <p className="note">{objectivityNote}</p>
                    </div>
                    <ul className="engagement-types">
                        {engagements.map((engagement) => (
                            <li key={engagement.title} className="engagement-type">
                                <h3>{engagement.title}</h3>
                                <p>{engagement.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <CtaBand
                title="Weighing a decision that is hard to reverse?"
                text="Share the problem and its context. We can then decide whether a decision review, a system assessment or a broader engagement makes sense."
                secondary={{ href: "/track-record", label: "Explore My Work" }}
            />
        </>
    );
}
