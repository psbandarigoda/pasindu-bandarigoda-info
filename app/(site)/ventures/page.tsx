import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { ValueCreationDiagram } from "@/components/diagrams/ValueCreationDiagram";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { VentureDetail } from "@/components/Ventures";
import { employerNote, nzoRelationship, objectivityNote } from "@/lib/brand";
import { frameworkNote } from "@/lib/frameworks";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
    title: "Business & Ventures",
    description:
        "The companies and ventures behind Pasindu Bandarigoda's advisory work: nZO Innovations (Pvt) Ltd, Entertain Passport (Pvt) Ltd and nVentureLab.",
    path: "/ventures",
});

const disclosures = [
    "Entertain Passport (Pvt) Ltd is a separate company. It is not a subsidiary of nZO Innovations (Pvt) Ltd.",
    objectivityNote,
    employerNote,
];

export default function VenturesPage() {
    return (
        <>
            <Breadcrumbs
                crumbs={[
                    { name: "Home", path: "/" },
                    { name: "Business & Ventures", path: "/ventures" },
                ]}
            />
            <PageHero
                eyebrow="Business & ventures"
                title="Business experience behind the advice."
                lead="Building and running companies means making product, technology, partnership and resource decisions where the consequences are real. That experience shapes how I advise."
            />

            <div className="section">
                <div className="shell">
                    <div className="relationship mb-l">
                        <p>{nzoRelationship}</p>
                    </div>
                    <VentureDetail />
                </div>
            </div>

            <section className="section theme-navy" aria-labelledby="value-title">
                <div className="shell">
                    <SectionHeader
                        id="value-title"
                        eyebrow="How value is created"
                        title="From business understanding to measurable value."
                        intro="The working model behind both the ventures and the advisory work."
                    />
                    <ValueCreationDiagram />
                    <p className="note mt-m">{frameworkNote}</p>
                </div>
            </section>

            <section className="section section--compact theme-sand" aria-labelledby="disclosure-title">
                <div className="shell split split--top">
                    <SectionHeader id="disclosure-title" eyebrow="Disclosure" title="How these relationships work." flush />
                    <ul className="principle-list">
                        {disclosures.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
            </section>

            <CtaBand
                title="Exploring a partnership or a venture collaboration?"
                text="I am open to conversations about strategic partnerships and product and venture collaboration."
                secondary={{ href: "/expertise", label: "Explore Expertise" }}
            />
        </>
    );
}
