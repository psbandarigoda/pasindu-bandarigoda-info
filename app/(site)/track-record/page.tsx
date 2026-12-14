import { ArrowLink } from "@/components/ArrowLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { StatusLabel } from "@/components/StatusLabel";
import { CaseStudy, MetricList, RoleTimeline } from "@/components/TrackRecord";
import { employerNote } from "@/lib/brand";
import { pageMetadata } from "@/lib/metadata";
import { caseStudies, education, professionalHistory } from "@/lib/track-record";

export const metadata = pageMetadata({
    title: "Track Record",
    description:
        "Selected enterprise technology work by Pasindu Bandarigoda: case studies with clear status, personal contribution and verified outcomes, plus professional history and education.",
    path: "/track-record",
});

export default function TrackRecordPage() {
    return (
        <>
            <Breadcrumbs
                crumbs={[
                    { name: "Home", path: "/" },
                    { name: "Track Record", path: "/track-record" },
                ]}
            />
            <PageHero
                eyebrow="Track record"
                title="Evidence behind my technology judgment."
                lead="Selected enterprise work, shown with its status, my personal contribution and the results achieved. Confidential details are generalized."
            />

            <section className="section theme-navy" aria-labelledby="glance-title">
                <div className="shell">
                    <SectionHeader id="glance-title" eyebrow="At a glance" title="Enterprise, partnerships and ventures." />
                    <MetricList />
                </div>
            </section>

            <section className="section" aria-labelledby="cases-title">
                <div className="shell">
                    <SectionHeader
                        id="cases-title"
                        eyebrow="Case studies"
                        title="Selected case studies."
                        intro="Each case follows the same structure: the business challenge, the underlying problem, the considerations, the approach, my contribution, the outcomes and the lessons."
                    />
                    <div className="status-legend" role="group" aria-label="Status labels">
                        <span>
                            <StatusLabel status="Completed" /> Delivered and in use
                        </span>
                        <span>
                            <StatusLabel status="In progress" /> Underway, no results claimed yet
                        </span>
                        <span>
                            <StatusLabel status="Proposed" /> Designed or proposed, not implemented
                        </span>
                    </div>
                    <div className="case-list">
                        {caseStudies.map((item) => (
                            <CaseStudy key={item.id} item={item} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="section theme-sand" id="experience" aria-labelledby="experience-title">
                <div className="shell">
                    <SectionHeader
                        id="experience-title"
                        eyebrow="Professional history"
                        title="Enterprise technology experience."
                    />
                    <RoleTimeline roles={professionalHistory} />
                    <p className="note mt-m">{employerNote}</p>
                </div>
            </section>

            <section className="section" id="education" aria-labelledby="education-title">
                <div className="shell">
                    <SectionHeader id="education-title" eyebrow="Education" title="Education." />
                    <ul className="education-list">
                        {education.map((item) => (
                            <li key={item.credential} className="education-item">
                                <span className="education-credential">{item.credential}</span>
                                <span className="education-meta">{item.institution}</span>
                                <span className="education-meta">{item.status}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="section-footer">
                        <ArrowLink href="/research">Research &amp; academic work</ArrowLink>
                    </div>
                </div>
            </section>

            <CtaBand
                title="Looking for this experience applied to your problem?"
                text="Enterprise engineering, company building and research shape how I approach a technology decision."
                secondary={{ href: "/ventures", label: "Business & Ventures" }}
            />
        </>
    );
}
