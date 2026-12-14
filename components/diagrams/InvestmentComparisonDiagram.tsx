import { strategicInvestment } from "@/lib/frameworks";

export function InvestmentComparisonDiagram() {
    const { solutionFirst, outcomeFirst } = strategicInvestment;

    return (
        <figure className="dg dg-compare">
            <div className="dg-compare-rows">
                <div className="dg-path dg-path--solution">
                    <p className="dg-path-label">
                        {solutionFirst.label}
                        <span>Starts with the technology</span>
                    </p>
                    <ol className="dg-chain" aria-label={`${solutionFirst.label} sequence`}>
                        {solutionFirst.steps.map((step) => (
                            <li key={step} className="dg-chain-step">
                                {step}
                            </li>
                        ))}
                    </ol>
                </div>
                <div className="dg-path dg-path--outcome">
                    <p className="dg-path-label">
                        {outcomeFirst.label}
                        <span>Starts with the business objective</span>
                    </p>
                    <ol className="dg-chain" aria-label={`${outcomeFirst.label} sequence`}>
                        {outcomeFirst.steps.map((step) => (
                            <li key={step} className="dg-chain-step">
                                {step}
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
            <figcaption className="dg-caption">
                <span className="dg-kicker">Framework {strategicInvestment.number}</span>
                <span className="dg-title">{strategicInvestment.title}</span>
                <span className="dg-message">{strategicInvestment.message}</span>
                <span className="note">{strategicInvestment.note}</span>
            </figcaption>
        </figure>
    );
}
