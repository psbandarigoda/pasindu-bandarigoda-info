import type { ReactNode } from "react";

type SectionHeaderProps = {
    id: string;
    eyebrow: string;
    title: string;
    intro?: ReactNode;
    flush?: boolean;
};

export function SectionHeader({ id, eyebrow, title, intro, flush = false }: SectionHeaderProps) {
    return (
        <div className={flush ? "section-header section-header--flush" : "section-header"}>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="section-title" id={id}>
                {title}
            </h2>
            {intro && <p className="section-intro">{intro}</p>}
        </div>
    );
}
