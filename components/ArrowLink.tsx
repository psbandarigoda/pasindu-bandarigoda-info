import Link from "next/link";
import type { ReactNode } from "react";

export function ExternalLabel() {
    return <span className="sr-only"> (opens in a new tab)</span>;
}

type ArrowLinkProps = {
    href: string;
    children: ReactNode;
    external?: boolean;
    className?: string;
};

export function ArrowLink({ href, children, external = false, className }: ArrowLinkProps) {
    const classes = ["text-link", className].filter(Boolean).join(" ");
    const content = (
        <>
            {children}
            <span className="arrow" aria-hidden="true">
                {external ? "↗" : "→"}
            </span>
            {external && <ExternalLabel />}
        </>
    );

    if (external) {
        return (
            <a className={classes} href={href} target="_blank" rel="noopener noreferrer">
                {content}
            </a>
        );
    }

    return (
        <Link className={classes} href={href}>
            {content}
        </Link>
    );
}
