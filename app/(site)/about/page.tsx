import { ArrowLink } from "@/components/ArrowLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { EcosystemDiagram } from "@/components/diagrams/EcosystemDiagram";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { Slogan } from "@/components/Slogan";
import { pageMetadata } from "@/lib/metadata";
import { experienceSummary } from "@/lib/track-record";

export const metadata = pageMetadata({
    title: "About",
    description:
        "How Pasindu Bandarigoda approaches technology strategy: business outcomes first, grounded in enterprise technology, systems thinking, founder experience and research.",
    path: "/about",
});

const philosophy = [
    {
        title: "Start from the outcome",
        text: "Every engagement starts with what needs to improve for the organization and how that improvement will be recognised. Platforms, architectures and AI options are considered once that is clear.",
    },
    {
        title: "Let strategy direct technology",
        text: "Technology is chosen, designed and measured by how well it supports the strategy, the people who rely on it and the outcome it was meant to create.",
    },
];

const foundations = [
    {
        title: "Enterprise technology",
        text: "Hands-on experience with enterprise platforms, software, infrastructure, observability, AI and MLOps, authentication, cloud and on-premises systems, and architecture.",
    },
    {
        title: "Systems thinking",
        text: "Looking across process, people, information, software, data, decisions and architecture, rather than treating an application in isolation.",
    },
    {
        title: "Founder and operator experience",
        text: "Product, technology, architecture, partnership, prioritization and resource decisions where the consequences are real.",
    },
    {
        title: "Research and academic perspective",
        text: "Emerging research in human–AI systems, cognition, decision-making, enterprise systems and decision support, presented as developing work rather than established doctrine.",
    },
];

const background = [
    {
        label: "Enterprise technology",
        title: "Track record",
        text: "Professional history, selected case studies and education.",
        href: "/track-record",
        link: "View the track record",
    },
    {
        label: "Companies & ventures",
        title: "Business & ventures",
        text: "nZO Innovations, Entertain Passport and nVentureLab.",
        href: "/ventures",
        link: "Explore the ventures",
    },
    {
        label: "Research & academia",
        title: "Research & academic work",
        text: "Research direction, ongoing research, supervision and teaching.",
        href: "/research",
        link: "Read about the research",
    },
];

export default function AboutPage() {
    return (
        <>
            <Breadcrumbs
                crumbs={[
                    { name: "Home", path: "/" },
                    { name: "About", path: "/about" },
                ]}
            />
            <PageHero
                eyebrow="About"
                title="Technology strategy grounded in how businesses actually work."
                lead="I work where business objectives and complex technology decisions intersect. The starting point is the outcome the organization needs, not a preferred platform, architecture, AI model or implementation method."
            />

            <section className="section theme-navy" aria-labelledby="philosophy-title">
                <div className="shell split split--top">
                    <div>
                        <p className="eyebrow">Philosophy</p>
                        <Slogan as="h2" id="philosophy-title" display />
                    </div>
                    <div>
                        <p className="section-intro">
                            Once the objective is clear, I examine how the system behind the problem actually works
                            before deciding what should change.
                        </p>
                        <ul className="principles">
                            {philosophy.map((item) => (
                                <li key={item.title} className="principle">
                                    <span className="principle-title">{item.title}</span>
                                    <span className="principle-text">{item.text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="section" aria-labelledby="foundations-title">
                <div className="shell">
                    <SectionHeader
                        id="foundations-title"
                        eyebrow="Foundations"
                        title="Four foundations behind the perspective."
                        intro={experienceSummary}
                    />
                    <ul className="foundation-grid">
                        {foundations.map((item, index) => (
                            <li key={item.title} className="foundation">
                                <span className="foundation-number" aria-hidden="true">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <h3 className="foundation-title">{item.title}</h3>
                                <p>{item.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="section theme-sand" aria-labelledby="ecosystem-title">
                <div className="shell">
                    <SectionHeader
                        id="ecosystem-title"
                        eyebrow="Professional ecosystem"
                        title="How the different parts of my work connect."
                        intro="Enterprise engineering, company building and research each inform the advice. None of them is the whole picture on its own."
                    />
                    <EcosystemDiagram />
                </div>
            </section>

            <section className="section" aria-labelledby="background-title">
                <div className="shell">
                    <SectionHeader id="background-title" eyebrow="Background" title="Where the experience comes from." />
                    <ul className="fact-grid">
                        {background.map((item) => (
                            <li key={item.href} className="fact">
                                <p className="fact-label">{item.label}</p>
                                <h3 className="fact-title">{item.title}</h3>
                                <p>{item.text}</p>
                                <ArrowLink href={item.href}>{item.link}</ArrowLink>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <CtaBand
                title="Facing a decision that crosses business and technology?"
                text="Start with a conversation about the problem, the context and the outcome you need."
                secondary={{ href: "/expertise", label: "Explore Expertise" }}
            />
        </>
    );
}
