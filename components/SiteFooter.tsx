import Link from "next/link";
import { identity, primaryNav, secondaryNav, slogan } from "@/lib/brand";
import { LINKEDIN_URL, NZO_URL, OWNER_EMAIL, TOPMATE_URL } from "@/lib/site";
import { ExternalLabel } from "./ArrowLink";

export function SiteFooter() {
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer theme-charcoal">
            <div className="shell">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <p className="footer-name">{identity.name}</p>
                        <p className="footer-title">{identity.title}</p>
                        <p className="footer-slogan">
                            <strong>{slogan.lead}</strong> <span>{slogan.support}</span>
                        </p>
                    </div>

                    <nav className="footer-col" aria-labelledby="footer-explore">
                        <h2 className="footer-heading" id="footer-explore">
                            Explore
                        </h2>
                        <ul className="footer-links">
                            {primaryNav.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href}>{item.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <nav className="footer-col" aria-labelledby="footer-more">
                        <h2 className="footer-heading" id="footer-more">
                            More
                        </h2>
                        <ul className="footer-links">
                            <li>
                                <Link href="/">Home</Link>
                            </li>
                            {secondaryNav.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href}>{item.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="footer-col">
                        <h2 className="footer-heading">Connect</h2>
                        <ul className="footer-links">
                            <li>
                                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                                    LinkedIn
                                    <ExternalLabel />
                                </a>
                            </li>
                            <li>
                                <a href={`mailto:${OWNER_EMAIL}`}>Email</a>
                            </li>
                            <li>
                                <a href={TOPMATE_URL} target="_blank" rel="noopener noreferrer">
                                    Schedule a conversation
                                    <ExternalLabel />
                                </a>
                            </li>
                            <li>
                                <a href={NZO_URL} target="_blank" rel="noopener noreferrer">
                                    nZO Innovations
                                    <ExternalLabel />
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {year} Pasindu Bandarigoda</p>
                    <p>Technology strategy and advisory services are delivered through nZO Innovations (Pvt) Ltd.</p>
                </div>
            </div>
        </footer>
    );
}
