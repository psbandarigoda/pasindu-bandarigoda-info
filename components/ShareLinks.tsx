"use client";

import { useState } from "react";
import { ExternalLabel } from "./ArrowLink";

type ShareLinksProps = {
    url: string;
    title: string;
};

export function ShareLinks({ url, title }: ShareLinksProps) {
    const [status, setStatus] = useState("");
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);

    const links = [
        { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, external: true },
        { label: "X (Twitter)", href: `https://x.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`, external: true },
        { label: "Email", href: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`, external: false },
    ];

    async function copyLink() {
        try {
            await navigator.clipboard.writeText(url);
            setStatus("Link copied.");
        } catch {
            setStatus("Could not copy the link. Please copy it from the address bar.");
        }
    }

    return (
        <div className="share">
            <p className="share-label" id="share-label">
                Share this article
            </p>
            <ul className="share-links" aria-labelledby="share-label">
                {links.map((link) => (
                    <li key={link.label}>
                        <a
                            className="share-button"
                            href={link.href}
                            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                            {link.label}
                            {link.external && <ExternalLabel />}
                        </a>
                    </li>
                ))}
                <li>
                    <button type="button" className="share-button" onClick={copyLink}>
                        Copy link
                    </button>
                </li>
            </ul>
            <p className="share-status" role="status">
                {status}
            </p>
        </div>
    );
}
