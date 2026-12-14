import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
    title: "Page not found",
    robots: { index: false, follow: true },
};

export default function NotFound() {
    return (
        <>
            <a className="skip-link" href="#main-content">
                Skip to main content
            </a>
            <SiteHeader />
            <main id="main-content" tabIndex={-1}>
                <section className="page-hero not-found" aria-labelledby="page-title">
                    <div className="shell">
                        <p className="eyebrow">Error 404</p>
                        <h1 className="page-hero-title" id="page-title">
                            This page could not be found.
                        </h1>
                        <p className="page-hero-lead">
                            The page may have moved during a recent update to this website. These links will take you to
                            the main sections.
                        </p>
                        <div className="page-hero-actions btn-group">
                            <Link className="btn btn-primary" href="/">
                                Go to the homepage
                            </Link>
                            <Link className="btn btn-secondary" href="/insights">
                                Read Insights
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
            <SiteFooter />
        </>
    );
}
