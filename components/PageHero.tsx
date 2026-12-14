import type { ReactNode } from "react";

type PageHeroProps = {
    eyebrow: string;
    title: string;
    lead?: ReactNode;
    children?: ReactNode;
};

export function PageHero({ eyebrow, title, lead, children }: PageHeroProps) {
    return (
        <section className="page-hero" aria-labelledby="page-title">
            <div className="shell">
                <p className="eyebrow">{eyebrow}</p>
                <h1 className="page-hero-title" id="page-title">
                    {title}
                </h1>
                {lead && <p className="page-hero-lead">{lead}</p>}
                {children && <div className="page-hero-actions btn-group">{children}</div>}
            </div>
        </section>
    );
}
