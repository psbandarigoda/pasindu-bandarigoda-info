import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactChannels } from "@/components/ContactChannels";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { contactInterests } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
    title: "Connect",
    description:
        "Contact Pasindu Bandarigoda about technology strategy and advisory, business partnerships, product and venture collaboration, speaking, research or professional networking.",
    path: "/connect",
});

export default function ConnectPage() {
    return (
        <>
            <Breadcrumbs
                crumbs={[
                    { name: "Home", path: "/" },
                    { name: "Connect", path: "/connect" },
                ]}
            />
            <PageHero
                eyebrow="Connect"
                title="Meaningful progress begins with the right conversation."
                lead="Tell me about the problem, the decision or the collaboration you have in mind. I respond within 48 hours."
            />

            <section className="section" aria-labelledby="form-title">
                <div className="shell contact-grid contact-grid--form">
                    <div className="form-panel">
                        <h2 className="form-title" id="form-title">
                            Send a message
                        </h2>
                        <ContactForm />
                    </div>
                    <aside className="contact-stack" aria-label="Contact information">
                        <div>
                            <h2 className="contact-subtitle">I am open to</h2>
                            <ul className="interest-areas">
                                {contactInterests.map((interest) => (
                                    <li key={interest}>{interest}</li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h2 className="contact-subtitle">Other ways to connect</h2>
                            <ContactChannels includePhone />
                        </div>
                        <p className="note">
                            Commercial technology strategy and advisory engagements are delivered through nZO
                            Innovations (Pvt) Ltd.
                        </p>
                    </aside>
                </div>
            </section>
        </>
    );
}
