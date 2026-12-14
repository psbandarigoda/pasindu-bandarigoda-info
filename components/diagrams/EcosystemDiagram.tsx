import { employerNote, identity } from "@/lib/brand";

const groups = [
    {
        id: "nzo",
        relation: "Founder & Director",
        name: "nZO Innovations (Pvt) Ltd",
        items: [
            "Technology Strategy & Advisory",
            "Technology Solutions",
            "Products & Venture Building",
            "nVentureLab (in development)",
        ],
    },
    {
        id: "passport",
        relation: "Co-Founder & Director",
        name: "Entertain Passport (Pvt) Ltd",
        items: ["Entertainment Ecosystem"],
    },
    {
        id: "enterprise",
        relation: "Senior Software Engineer · employment",
        name: "Enterprise Technology Experience",
        items: ["IFS"],
    },
    {
        id: "academia",
        relation: "Researcher · Visiting Lecturer",
        name: "Research & Academia",
        items: ["Research", "Lecturing", "Research Supervision"],
    },
];

const connectorEnds = [
    { x: "18%", y: "20%" },
    { x: "82%", y: "20%" },
    { x: "18%", y: "80%" },
    { x: "82%", y: "80%" },
];

export function EcosystemDiagram() {
    return (
        <figure className="dg dg-ecosystem">
            <div className="eco">
                <svg className="eco-lines" aria-hidden="true" focusable="false">
                    {connectorEnds.map((end) => (
                        <line key={`${end.x}-${end.y}`} x1="50%" y1="50%" x2={end.x} y2={end.y} />
                    ))}
                </svg>
                <div className="eco-core">
                    <span className="eco-core-name">{identity.name}</span>
                    <span className="eco-core-title">{identity.title}</span>
                </div>
                {groups.map((group) => (
                    <section key={group.id} className={`eco-group eco-group--${group.id}`} aria-label={group.name}>
                        <p className="eco-relation">{group.relation}</p>
                        <p className="eco-name">{group.name}</p>
                        <ul className="tick-list">
                            {group.items.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
            <figcaption className="dg-caption">
                <span className="note">
                    A map of professional affiliations, not an ownership or legal structure. Entertain Passport (Pvt) Ltd
                    is a separate company. {employerNote}
                </span>
            </figcaption>
        </figure>
    );
}
