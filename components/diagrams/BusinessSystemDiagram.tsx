import { businessSystem } from "@/lib/frameworks";
import { polar } from "./geometry";

const SIZE = 600;
const CENTRE = SIZE / 2;
const RING = 200;
const NODE_RADIUS = 74;
const CORE_RADIUS = 86;

export function BusinessSystemDiagram({ showMessage = true }: { showMessage?: boolean }) {
    const nodes = businessSystem.parts.map((label, index) => {
        const angle = -90 + index * 60;
        return { label, angle, ...polar(CENTRE, CENTRE, angle, RING) };
    });
    const partList = businessSystem.parts.join(", ");

    return (
        <figure className="dg dg-system">
            <svg
                className="dg-svg"
                viewBox={`0 0 ${SIZE} ${SIZE}`}
                role="img"
                aria-labelledby="dg-system-title dg-system-desc"
            >
                <title id="dg-system-title">{businessSystem.title}</title>
                <desc id="dg-system-desc">
                    {`${businessSystem.centre} sits at the centre, connected to six interdependent parts of the business: ${partList}. Each part connects to its neighbours and to the centre, so a change in one part affects the others.`}
                </desc>

                <circle className="dg-ring" cx={CENTRE} cy={CENTRE} r={RING} />
                <circle className="dg-accent-ring" cx={CENTRE} cy={CENTRE} r={CORE_RADIUS + 18} />

                {nodes.map((node) => {
                    const from = polar(CENTRE, CENTRE, node.angle, CORE_RADIUS + 4);
                    const to = polar(CENTRE, CENTRE, node.angle, RING - NODE_RADIUS - 4);
                    return <line key={`spoke-${node.label}`} className="dg-spoke" x1={from.x} y1={from.y} x2={to.x} y2={to.y} />;
                })}

                {nodes.map((node) => (
                    <g key={node.label}>
                        <circle className="dg-node" cx={node.x} cy={node.y} r={NODE_RADIUS} />
                        <text className="dg-node-label" x={node.x} y={node.y} textAnchor="middle" dominantBaseline="central">
                            {node.label}
                        </text>
                    </g>
                ))}

                <circle className="dg-core" cx={CENTRE} cy={CENTRE} r={CORE_RADIUS} />
                <text className="dg-core-label" x={CENTRE} y={CENTRE - 16} textAnchor="middle" dominantBaseline="central">
                    Business
                </text>
                <text className="dg-core-label" x={CENTRE} y={CENTRE + 20} textAnchor="middle" dominantBaseline="central">
                    value
                </text>
            </svg>
            <figcaption className="dg-caption">
                <span className="dg-kicker">Framework {businessSystem.number}</span>
                <span className="dg-title">{businessSystem.title}</span>
                {showMessage && <span className="dg-message">{businessSystem.message}</span>}
            </figcaption>
        </figure>
    );
}
