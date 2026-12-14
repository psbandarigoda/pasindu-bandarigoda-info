import Image from "next/image";
import Link from "next/link";
import { ArrowLink } from "@/components/ArrowLink";
import { AudienceGrid } from "@/components/AudienceGrid";
import { ContactChannels } from "@/components/ContactChannels";
import { BusinessSystemDiagram } from "@/components/diagrams/BusinessSystemDiagram";
import { ProblemOutcomeDiagram } from "@/components/diagrams/ProblemOutcomeDiagram";
import { EngagementList } from "@/components/EngagementList";
import { ExpertiseSummary } from "@/components/Expertise";
import { InsightList } from "@/components/InsightList";
import { SectionHeader } from "@/components/SectionHeader";
import { Slogan } from "@/components/Slogan";
import { StatusLabel } from "@/components/StatusLabel";
import { MetricList } from "@/components/TrackRecord";
import { VentureList } from "@/components/Ventures";
import { affiliations, audiences, identity, nzoRelationship } from "@/lib/brand";
import { contactInterests } from "@/lib/contact";
import { frameworkNote } from "@/lib/frameworks";
import { sortedInsights } from "@/lib/insights";
import { pageMetadata } from "@/lib/metadata";
import { professionalEngagements, researchDirection } from "@/lib/research";
import { PROFILE_IMAGE, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { caseStudies } from "@/lib/track-record";

export const metadata = pageMetadata({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    path: "/",
    absoluteTitle: true,
});

const philosophyPrinciples = [
    {
        title: "Problem before platform",
        text: "Start from what needs to improve, not from a preferred tool, model or vendor roadmap.",
    },
    {
        title: "Evidence over trends",
        text: "Direction based on operating context, constraints and trade-offs.",
    },
    {
        title: "Grounded in real systems",
        text: "Advice shaped by enterprise engineering, company building and research.",
    },
];

const featuredCases = caseStudies.filter((item) => item.status === "Completed");

export default function HomePage() {
    return (
        <>
            {/* 1. Hero */}
            <section className="hero" aria-labelledby="hero-title">
                <div className="shell hero-grid">
                    <div className="hero-cover">
                        <div className="hero-portrait">
                            <div className="hero-portrait-frame">
                                <Image
                                    src={PROFILE_IMAGE}
                                    alt="Portrait of Pasindu Bandarigoda"
                                    width={1200}
                                    height={1200}
                                    sizes="(min-width: 1024px) 430px, 380px"
                                    priority
                                />
                            </div>
                        </div>
                        <div className="hero-identity">
                            <p className="eyebrow">{identity.title}</p>
                            <p className="hero-positioning">
                                {identity.positioning.split(" · ").map((phrase, index) => (
                                    <span key={phrase}>
                                        {index > 0 && <span className="hero-positioning-separator">{" · "}</span>}
                                        {phrase}
                                    </span>
                                ))}
                            </p>
                        </div>
                    </div>
                    <h1 className="hero-title" id="hero-title">
                        {identity.headline}
                    </h1>
                    <div className="hero-body">
                        <p className="hero-lead">{identity.description}</p>
                        <Slogan />
                        <ul className="audience-inline" aria-label="Who I work with">
                            {audiences.map((audience) => (
                                <li key={audience.role}>{audience.role}</li>
                            ))}
                        </ul>
                        <div className="hero-actions btn-group">
                            <Link className="btn btn-primary" href="/connect">
                                Discuss a Problem
                            </Link>
                            <Link className="btn btn-secondary" href="/track-record">
                                Explore My Work
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Professional and business affiliations */}
            <section className="affiliations" aria-labelledby="affiliations-title">
                <div className="shell affiliations-inner">
                    <h2 className="affiliations-label" id="affiliations-title">
                        Experience and affiliations
                    </h2>
                    <ul className="affiliations-list">
                        {affiliations.map((item) => (
                            <li key={item.name}>
                                <span className="affiliation-name">{item.name}</span>
                                <span className="affiliation-role">{item.role}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* 3. Strategic philosophy */}
            <section className="section theme-navy" aria-labelledby="philosophy-title">
                <div className="shell split">
                    <div>
                        <SectionHeader
                            id="philosophy-title"
                            eyebrow="Strategic philosophy"
                            title="A business is an interconnected system."
                            intro="Changing one component can affect the behaviour and outcomes of the entire organization."
                            flush
                        />
                        <p className="muted mt-m">
                            So I look at the whole system behind a problem: leadership, people, processes, finance and
                            the market, as well as technology. Technology creates value when it moves that system towards
                            the result the business needs.
                        </p>
                        <ul className="principles">
                            {philosophyPrinciples.map((principle) => (
                                <li key={principle.title} className="principle">
                                    <span className="principle-title">{principle.title}</span>
                                    <span className="principle-text">{principle.text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <BusinessSystemDiagram showMessage={false} />
                        <p className="note mt-s">{frameworkNote}</p>
                    </div>
                </div>
            </section>

            {/* 4. Who I work with */}
            <section className="section" aria-labelledby="audiences-title">
                <div className="shell">
                    <SectionHeader
                        id="audiences-title"
                        eyebrow="Who I work with"
                        title="Leaders responsible for decisions that cross business and technology."
                        intro="Each role carries a different part of the same system, so the conversation starts where their responsibility sits."
                    />
                    <AudienceGrid />
                </div>
            </section>

            {/* 5. Areas of strategic expertise */}
            <section className="section theme-sand" aria-labelledby="expertise-title">
                <div className="shell">
                    <SectionHeader
                        id="expertise-title"
                        eyebrow="Expertise"
                        title="Four areas of strategic expertise."
                        intro="Each one starts with a business problem, not a technology."
                    />
                    <ExpertiseSummary />
                    <div className="section-footer">
                        <ArrowLink href="/expertise">Explore expertise</ArrowLink>
                    </div>
                </div>
            </section>

            {/* 6. Strategic problem-solving approach */}
            <section className="section theme-navy" aria-labelledby="approach-title">
                <div className="shell">
                    <SectionHeader
                        id="approach-title"
                        eyebrow="Approach"
                        title="A disciplined approach to complex problems."
                        intro="Technology decisions come after the context and the real problem are understood, and the result is measured against the original objective."
                    />
                    <ProblemOutcomeDiagram />
                    <div className="section-footer">
                        <ArrowLink href="/expertise#approach">How I work</ArrowLink>
                    </div>
                </div>
            </section>

            {/* 7. Companies and ventures */}
            <section className="section" aria-labelledby="ventures-title">
                <div className="shell">
                    <SectionHeader id="ventures-title" eyebrow="Companies & ventures" title="Companies and ventures." />
                    <div className="relationship mb-l">
                        <p>{nzoRelationship}</p>
                    </div>
                    <VentureList />
                    <div className="section-footer">
                        <ArrowLink href="/ventures">Business &amp; ventures</ArrowLink>
                    </div>
                </div>
            </section>

            {/* 8. Selected track record */}
            <section className="section theme-navy" aria-labelledby="track-title">
                <div className="shell">
                    <SectionHeader
                        id="track-title"
                        eyebrow="Track record"
                        title="Experience across enterprise, partnerships and ventures."
                        intro="Selected enterprise work is shown below with its status and context, and team outcomes are labelled as such."
                    />
                    <MetricList />
                    <ul className="case-teasers">
                        {featuredCases.map((item) => (
                            <li key={item.id} className="case-teaser">
                                <h3 className="case-teaser-title">
                                    <Link href={`/track-record#${item.id}`}>{item.title}</Link>
                                </h3>
                                <StatusLabel status={item.status} />
                                <p>{item.summary}</p>
                            </li>
                        ))}
                    </ul>
                    <div className="section-footer">
                        <ArrowLink href="/track-record">View the track record</ArrowLink>
                    </div>
                </div>
            </section>

            {/* 9. Research and professional contributions */}
            <section className="section" aria-labelledby="research-title">
                <div className="shell">
                    <SectionHeader
                        id="research-title"
                        eyebrow="Research & academia"
                        title="Research that sharpens the advisory work."
                        intro={researchDirection.description}
                    />
                    <ul className="fact-grid">
                        <li className="fact">
                            <p className="fact-label">Research direction</p>
                            <h3 className="fact-title">{researchDirection.title}</h3>
                            <p>{researchDirection.status}</p>
                        </li>
                        <li className="fact">
                            <p className="fact-label">Researcher · BrAIN Labs Inc.</p>
                            <h3 className="fact-title">Towards Tiny Transformers</h3>
                            <p>Ongoing research, 2025 – present</p>
                        </li>
                        <li className="fact">
                            <p className="fact-label">Informatics Institute of Technology</p>
                            <h3 className="fact-title">Visiting Lecturer &amp; Research Supervisor</h3>
                            <p>Supervision, examination and research guidance, 2026 – present</p>
                        </li>
                    </ul>
                    <div className="section-footer">
                        <ArrowLink href="/research">Research &amp; academia</ArrowLink>
                    </div>
                </div>
            </section>

            {/* 10. Latest published insights */}
            <section className="section theme-sand" aria-labelledby="insights-title">
                <div className="shell">
                    <SectionHeader id="insights-title" eyebrow="Insights" title="Latest published insights." />
                    <InsightList items={sortedInsights.slice(0, 3)} />
                    <div className="section-footer">
                        <ArrowLink href="/insights">All insights</ArrowLink>
                    </div>
                </div>
            </section>

            {/* 11. Selected professional engagements */}
            {professionalEngagements.length > 0 && (
                <section className="section" aria-labelledby="engagements-title">
                    <div className="shell">
                        <SectionHeader
                            id="engagements-title"
                            eyebrow="Professional engagements"
                            title="Teaching, speaking and academic service."
                        />
                        <EngagementList items={professionalEngagements} />
                    </div>
                </section>
            )}

            {/* 12. Contact and collaboration */}
            <section className="section theme-navy" id="connect" aria-labelledby="connect-title">
                <div className="shell contact-grid">
                    <div>
                        <SectionHeader
                            id="connect-title"
                            eyebrow="Connect"
                            title="Meaningful progress begins with the right conversation."
                            intro="Whether you are weighing a technology decision, exploring a partnership or planning a collaboration, I would be glad to hear about it."
                            flush
                        />
                        <div className="btn-group mt-l">
                            <Link className="btn btn-primary" href="/connect">
                                Discuss a Problem
                            </Link>
                        </div>
                    </div>
                    <div className="contact-stack">
                        <div>
                            <h3 className="contact-subtitle">I am open to</h3>
                            <ul className="interest-areas">
                                {contactInterests.map((interest) => (
                                    <li key={interest}>{interest}</li>
                                ))}
                            </ul>
                        </div>
                        <ContactChannels />
                    </div>
                </div>
            </section>
        </>
    );
}
