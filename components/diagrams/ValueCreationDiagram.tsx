import type { CSSProperties } from "react";
import { valueCreation } from "@/lib/frameworks";

export function ValueCreationDiagram() {
    return (
        <figure className="dg dg-value">
            <div>
                <ol className="dg-value-steps">
                    {valueCreation.steps.map((step, index) => (
                        <li
                            key={step.title}
                            className="dg-value-step"
                            style={{ "--rise": index } as CSSProperties}
                        >
                            <span className="dg-value-number" aria-hidden="true">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <p className="dg-value-title">{step.title}</p>
                            <p className="dg-value-text">{step.text}</p>
                        </li>
                    ))}
                </ol>
                <div className="dg-loopback" aria-hidden="true">
                    <span className="dg-loopback-label">Feedback loop</span>
                </div>
            </div>
            <figcaption className="dg-caption">
                <span className="dg-kicker">Framework {valueCreation.number}</span>
                <span className="dg-title">{valueCreation.title}</span>
                <span className="dg-message">{valueCreation.feedback}</span>
            </figcaption>
        </figure>
    );
}
