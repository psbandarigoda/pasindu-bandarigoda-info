import type { CaseStudy as CaseStudyItem, Role } from "@/lib/track-record";
import { headlineMetrics } from "@/lib/track-record";
import { StatusLabel } from "./StatusLabel";

export function MetricList() {
    return (
        <ul className="metrics">
            {headlineMetrics.map((metric) => (
                <li key={metric.value} className="metric">
                    <span className="metric-value">{metric.value}</span>
                    <span className="metric-label">{metric.label}</span>
                    {metric.context && <span className="metric-context">{metric.context}</span>}
                </li>
            ))}
        </ul>
    );
}

export function CaseStudy({ item }: { item: CaseStudyItem }) {
    return (
        <article id={item.id} className="case" aria-labelledby={`${item.id}-title`}>
            <header className="case-header">
                <p className="case-meta">
                    <StatusLabel status={item.status} />
                    <span>
                        {item.organization} · {item.area}
                    </span>
                </p>
                <h3 className="case-title" id={`${item.id}-title`}>
                    {item.title}
                </h3>
                <p className="case-summary">{item.summary}</p>
            </header>
            <dl className="case-grid">
                <div className="case-part">
                    <dt>Business challenge</dt>
                    <dd>{item.challenge}</dd>
                </div>
                <div className="case-part">
                    <dt>Underlying problem</dt>
                    <dd>{item.problem}</dd>
                </div>
                <div className="case-part">
                    <dt>Strategic considerations</dt>
                    <dd>
                        <ul className="tick-list">
                            {item.considerations.map((consideration) => (
                                <li key={consideration}>{consideration}</li>
                            ))}
                        </ul>
                    </dd>
                </div>
                <div className="case-part">
                    <dt>Selected approach</dt>
                    <dd>{item.approach}</dd>
                </div>
                <div className="case-part">
                    <dt>My contribution</dt>
                    <dd>{item.contribution}</dd>
                </div>
                <div className="case-part">
                    <dt>Outcomes</dt>
                    <dd>
                        {item.outcomes.map((outcome) => (
                            <p key={outcome}>{outcome}</p>
                        ))}
                        {item.teamNote && <p className="case-team-note">{item.teamNote}</p>}
                    </dd>
                </div>
                <div className="case-part case-part--wide">
                    <dt>Lessons</dt>
                    <dd>{item.lessons}</dd>
                </div>
            </dl>
        </article>
    );
}

export function RoleTimeline({ roles }: { roles: Role[] }) {
    return (
        <ol className="timeline">
            {roles.map((role) => (
                <li key={`${role.organization}-${role.period}`} className="timeline-entry">
                    <div>
                        <p className="timeline-period">{role.period}</p>
                        <p className="timeline-org">{role.organization}</p>
                    </div>
                    <div>
                        <h3 className="timeline-title">{role.title}</h3>
                        <ul className="tick-list">
                            {role.highlights.map((highlight) => (
                                <li key={highlight}>{highlight}</li>
                            ))}
                        </ul>
                    </div>
                </li>
            ))}
        </ol>
    );
}
