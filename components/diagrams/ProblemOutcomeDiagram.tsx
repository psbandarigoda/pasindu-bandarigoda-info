import { problemToOutcome } from "@/lib/frameworks";
import { polar, radiansToDegrees } from "./geometry";

const SIZE = 600;
const CENTRE = SIZE / 2;
const RING = 205;
const NODE_RADIUS = 60;
const ARC_GAP = radiansToDegrees((NODE_RADIUS + 12) / RING);

function LoopIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M20 12a8 8 0 1 1-2.34-5.66" />
            <path d="M20 4v4h-4" />
        </svg>
    );
}

export function ProblemOutcomeDiagram() {
    const { steps } = problemToOutcome;
    const nodes = steps.map((step, index) => {
        const angle = -90 + index * 60;
        return { step, angle, ...polar(CENTRE, CENTRE, angle, RING) };
    });
    const feedbackLabel = polar(CENTRE, CENTRE, 240, RING + 48);

    return (
        <figure className="dg dg-loop">
            <div className="dg-loop-body">
                <div className="dg-loop-visual">
                    <svg
                        className="dg-svg"
                        viewBox={`0 0 ${SIZE} ${SIZE}`}
                        role="img"
                        aria-labelledby="dg-loop-title dg-loop-desc"
                    >
                        <title id="dg-loop-title">{problemToOutcome.title}</title>
                        <desc id="dg-loop-desc">
                            {`A cycle of six steps: ${steps.map((step) => step.title).join(", ")}. A feedback loop returns from measuring outcomes to understanding the business context.`}
                        </desc>
                        <defs>
                            <marker
                                id="dg-loop-arrow"
                                viewBox="0 0 10 10"
                                refX="8"
                                refY="5"
                                markerWidth="7"
                                markerHeight="7"
                                orient="auto"
                            >
                                <path className="dg-arrowhead" d="M0 0 L10 5 L0 10 z" />
                            </marker>
                        </defs>

                        {nodes.map((node, index) => {
                            const start = polar(CENTRE, CENTRE, node.angle + ARC_GAP, RING);
                            const end = polar(CENTRE, CENTRE, node.angle + 60 - ARC_GAP, RING);
                            const feedback = index === nodes.length - 1;
                            return (
                                <path
                                    key={`arc-${node.step.number}`}
                                    className={`dg-arc${feedback ? " dg-arc--feedback" : ""}`}
                                    d={`M ${start.x} ${start.y} A ${RING} ${RING} 0 0 1 ${end.x} ${end.y}`}
                                    markerEnd="url(#dg-loop-arrow)"
                                />
                            );
                        })}

                        {nodes.map((node) => (
                            <g key={node.step.number}>
                                <circle className="dg-node" cx={node.x} cy={node.y} r={NODE_RADIUS} />
                                <text className="dg-node-number" x={node.x} y={node.y - 10} textAnchor="middle" dominantBaseline="central">
                                    {node.step.number}
                                </text>
                                <text className="dg-node-word" x={node.x} y={node.y + 20} textAnchor="middle" dominantBaseline="central">
                                    {node.step.short}
                                </text>
                            </g>
                        ))}

                        <text className="dg-feedback-label" x={feedbackLabel.x} y={feedbackLabel.y} textAnchor="end">
                            Learn and refine
                        </text>

                        <text className="dg-centre-label" x={CENTRE} y={CENTRE - 18} textAnchor="middle" dominantBaseline="central">
                            From problems
                        </text>
                        <text className="dg-centre-label" x={CENTRE} y={CENTRE + 16} textAnchor="middle" dominantBaseline="central">
                            to outcomes
                        </text>
                    </svg>
                </div>

                <div>
                    <ol className="dg-steps">
                        {steps.map((step) => (
                            <li key={step.number} className="dg-step">
                                <span className="dg-step-number" aria-hidden="true">
                                    {step.number}
                                </span>
                                <div>
                                    <p className="dg-step-title">{step.title}</p>
                                    <p className="dg-step-text">{step.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <p className="dg-feedback">
                        <LoopIcon />
                        <span>{problemToOutcome.feedback}</span>
                    </p>
                </div>
            </div>
            <figcaption className="dg-caption">
                <span className="dg-kicker">Framework {problemToOutcome.number}</span>
                <span className="dg-title">{problemToOutcome.title}</span>
                <span className="note">{problemToOutcome.note}</span>
            </figcaption>
        </figure>
    );
}
