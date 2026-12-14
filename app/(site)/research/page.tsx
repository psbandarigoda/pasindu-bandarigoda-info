import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { EngagementList } from "@/components/EngagementList";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { StatusLabel } from "@/components/StatusLabel";
import { RoleTimeline } from "@/components/TrackRecord";
import { pageMetadata } from "@/lib/metadata";
import {
    academicRoles,
    completedResearch,
    ongoingResearch,
    professionalEngagements,
    publications,
    researchDirection,
    researchInterests,
    supervisedResearch,
    type ResearchItem,
} from "@/lib/research";

export const metadata = pageMetadata({
    title: "Research & Academia",
    description:
        "Research direction, ongoing research, academic roles, research supervision and professional engagements of Pasindu Bandarigoda.",
    path: "/research",
});

function ResearchList({ items }: { items: ResearchItem[] }) {
    return (
        <ul className="research-list">
            {items.map((item) => (
                <li key={item.title} className="research-item">
                    <h3 className="research-title">{item.title}</h3>
                    <StatusLabel status={item.status} />
                    <p className="research-context">
                        {item.context}
                        {item.period && ` · ${item.period}`}
                    </p>
                </li>
            ))}
        </ul>
    );
}

export default function ResearchPage() {
    return (
        <>
            <Breadcrumbs
                crumbs={[
                    { name: "Home", path: "/" },
                    { name: "Research & Academia", path: "/research" },
                ]}
            />
            <PageHero
                eyebrow="Research & academia"
                title="Research and academic work."
                lead="Research and teaching keep the advisory work rigorous. Interests, ongoing work and supervised projects are listed separately, so nothing is presented as more established than it is."
            />

            <section className="section" aria-labelledby="direction-title">
                <div className="shell split split--top">
                    <div>
                        <SectionHeader
                            id="direction-title"
                            eyebrow="Research direction"
                            title={researchDirection.title}
                            intro={researchDirection.description}
                            flush
                        />
                        <p className="note mt-m">{researchDirection.status}</p>
                    </div>
                    <div>
                        <h3 className="column-title">Research interests</h3>
                        <ul className="tag-list">
                            {researchInterests.map((interest) => (
                                <li key={interest}>{interest}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {ongoingResearch.length > 0 && (
                <section className="section theme-sand" aria-labelledby="ongoing-title">
                    <div className="shell">
                        <SectionHeader id="ongoing-title" eyebrow="Ongoing research" title="Work in progress." />
                        <ResearchList items={ongoingResearch} />
                    </div>
                </section>
            )}

            {completedResearch.length > 0 && (
                <section className="section" aria-labelledby="completed-title">
                    <div className="shell">
                        <SectionHeader id="completed-title" eyebrow="Completed research" title="Completed research." />
                        <ResearchList items={completedResearch} />
                    </div>
                </section>
            )}

            {publications.length > 0 && (
                <section className="section" aria-labelledby="publications-title">
                    <div className="shell">
                        <SectionHeader id="publications-title" eyebrow="Publications" title="Published work." />
                        <ul className="research-list">
                            {publications.map((publication) => (
                                <li key={publication.title} className="research-item">
                                    <h3 className="research-title">
                                        {publication.href ? (
                                            <a href={publication.href} target="_blank" rel="noopener noreferrer">
                                                {publication.title}
                                            </a>
                                        ) : (
                                            publication.title
                                        )}
                                    </h3>
                                    <p className="research-context">
                                        {publication.venue} · {publication.year}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            <section className="section theme-navy" aria-labelledby="roles-title">
                <div className="shell">
                    <SectionHeader
                        id="roles-title"
                        eyebrow="Academic roles"
                        title="Teaching, supervision and examination."
                    />
                    <RoleTimeline roles={academicRoles} />
                </div>
            </section>

            <section className="section" aria-labelledby="supervision-title">
                <div className="shell">
                    <SectionHeader
                        id="supervision-title"
                        eyebrow="Research supervision"
                        title="Research projects under supervision at IIT."
                        intro="Listed separately so they are not mistaken for personal publications."
                    />
                    <ol className="numbered-list">
                        {supervisedResearch.map((title) => (
                            <li key={title}>{title}</li>
                        ))}
                    </ol>
                </div>
            </section>

            {professionalEngagements.length > 0 && (
                <section className="section theme-sand" id="engagements" aria-labelledby="engagements-title">
                    <div className="shell">
                        <SectionHeader
                            id="engagements-title"
                            eyebrow="Professional engagements"
                            title="Teaching, speaking and academic service."
                        />
                        <EngagementList items={professionalEngagements} variant="detailed" />
                    </div>
                </section>
            )}

            <CtaBand
                title="Interested in speaking or research collaboration?"
                text="I welcome invitations to speak, teach and collaborate on research connected to enterprise decisions, AI and complex systems."
                secondary={{ href: "/insights", label: "Read Insights" }}
            />
        </>
    );
}
