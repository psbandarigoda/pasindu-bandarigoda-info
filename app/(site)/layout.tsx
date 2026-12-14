import { ScrollButton } from "@/components/ScrollButton";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <a className="skip-link" href="#main-content">
                Skip to main content
            </a>
            <SiteHeader />
            <main id="main-content" tabIndex={-1}>
                {children}
            </main>
            <SiteFooter />
            <ScrollButton />
        </>
    );
}
