import Link from "next/link";
import { expertiseAreas } from "@/lib/expertise";

export function ExpertiseSummary() {
    return (
        <ul className="expertise-grid">
            {expertiseAreas.map((area) => (
                <li key={area.id} className="expertise-card">
                    <span className="expertise-number" aria-hidden="true">
                        {area.number}
                    </span>
                    <h3 className="expertise-title">
                        <Link href={`/expertise#${area.id}`}>{area.title}</Link>
                    </h3>
                    <p className="expertise-summary">{area.summary}</p>
                </li>
            ))}
        </ul>
    );
}

export function ExpertiseDetail() {
    return (
        <div>
            {expertiseAreas.map((area) => (
                <article key={area.id} id={area.id} className="expertise-detail" aria-labelledby={`${area.id}-title`}>
                    <header className="expertise-detail-header">
                        <span className="expertise-number" aria-hidden="true">
                            {area.number}
                        </span>
                        <h2 className="expertise-detail-title" id={`${area.id}-title`}>
                            {area.title}
                        </h2>
                        <p className="expertise-summary">{area.summary}</p>
                    </header>
                    <div className="expertise-columns">
                        <div>
                            <h3 className="column-title">Typical business problems</h3>
                            <ul className="tick-list">
                                {area.problems.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="column-title">Strategic considerations</h3>
                            <ul className="tick-list">
                                {area.considerations.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="column-title">Possible outcomes</h3>
                            <ul className="tick-list">
                                {area.outcomes.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
}
