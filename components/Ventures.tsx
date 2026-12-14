import { ventures, type Venture } from "@/lib/ventures";
import { ArrowLink } from "./ArrowLink";
import { StatusLabel } from "./StatusLabel";

function VentureLink({ venture }: { venture: Venture }) {
    if (!venture.url) {
        return null;
    }
    return (
        <ArrowLink href={venture.url} external>
            Visit website<span className="sr-only">: {venture.name}</span>
        </ArrowLink>
    );
}

export function VentureList() {
    return (
        <ul className="venture-list">
            {ventures.map((venture) => (
                <li key={venture.id} className="venture">
                    <div>
                        <h3 className="venture-name">{venture.name}</h3>
                        <p className="venture-role">{venture.role}</p>
                        {venture.period && <p className="venture-period">{venture.period}</p>}
                        {venture.status === "In development" && <StatusLabel status={venture.status} />}
                    </div>
                    <p className="venture-positioning">{venture.positioning}</p>
                    <div className="venture-link">
                        {venture.url ? (
                            <VentureLink venture={venture} />
                        ) : (
                            <ArrowLink href={`/ventures#${venture.id}`}>
                                Read more<span className="sr-only">: {venture.name}</span>
                            </ArrowLink>
                        )}
                    </div>
                </li>
            ))}
        </ul>
    );
}

export function VentureDetail() {
    return (
        <div>
            {ventures.map((venture) => (
                <article
                    key={venture.id}
                    id={venture.id}
                    className="venture-detail"
                    aria-labelledby={`${venture.id}-title`}
                >
                    <header>
                        <h2 className="venture-detail-title" id={`${venture.id}-title`}>
                            {venture.name}
                        </h2>
                        <p className="venture-role">{venture.role}</p>
                        {venture.period && <p className="venture-period">{venture.period}</p>}
                        <p className="venture-status">
                            <StatusLabel status={venture.status} />
                        </p>
                    </header>
                    <div className="venture-detail-body">
                        <p className="venture-detail-positioning">{venture.positioning}</p>
                        <div>
                            <h3 className="column-title">Key areas</h3>
                            <ul className="tag-list">
                                {venture.areas.map((area) => (
                                    <li key={area}>{area}</li>
                                ))}
                            </ul>
                        </div>
                        {venture.note && <p className="note">{venture.note}</p>}
                        {venture.url && (
                            <p>
                                <VentureLink venture={venture} />
                            </p>
                        )}
                    </div>
                </article>
            ))}
        </div>
    );
}
