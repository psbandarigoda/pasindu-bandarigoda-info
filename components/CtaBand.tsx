import Link from "next/link";
import type { ReactNode } from "react";

type CtaBandProps = {
    title: string;
    text: ReactNode;
    secondary?: { href: string; label: string };
};

export function CtaBand({ title, text, secondary }: CtaBandProps) {
    return (
        <section className="section section--compact theme-navy cta-band" aria-labelledby="cta-band-title">
            <div className="shell cta-band-inner">
                <div>
                    <h2 className="cta-band-title" id="cta-band-title">
                        {title}
                    </h2>
                    <p className="cta-band-text">{text}</p>
                </div>
                <div className="btn-group">
                    <Link className="btn btn-primary" href="/connect">
                        Discuss a Problem
                    </Link>
                    {secondary && (
                        <Link className="btn btn-secondary" href={secondary.href}>
                            {secondary.label}
                        </Link>
                    )}
                </div>
            </div>
        </section>
    );
}
