import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";
import { OWNER_EMAIL } from "@/lib/site";

export const metadata = pageMetadata({
    title: "Privacy Policy",
    description: "How pasindubandarigoda.com handles the information you share through the contact form.",
    path: "/privacy",
});

export default function PrivacyPage() {
    return (
        <>
            <Breadcrumbs
                crumbs={[
                    { name: "Home", path: "/" },
                    { name: "Privacy Policy", path: "/privacy" },
                ]}
            />
            <PageHero
                eyebrow="Privacy"
                title="Privacy Policy"
                lead="This website collects as little information as possible. This page explains what is collected, why, and the choices you have."
            />

            <div className="section">
                <div className="shell legal">
                    <p className="note">Last updated: December 2026</p>

                    <section aria-labelledby="privacy-responsible">
                        <h2 id="privacy-responsible">Who is responsible</h2>
                        <p>
                            This website is operated by Pasindu Bandarigoda. For any question about your information,
                            email <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>.
                        </p>
                    </section>

                    <section aria-labelledby="privacy-collected">
                        <h2 id="privacy-collected">What is collected</h2>
                        <p>When you send a message through the contact form, the following is collected:</p>
                        <ul>
                            <li>Your name, email address, area of interest and message.</li>
                            <li>
                                Optional details you choose to add: company, role, region and context about a technology
                                decision.
                            </li>
                        </ul>
                        <p>Nothing is collected from visitors who do not submit the form, apart from the technical data described below.</p>
                    </section>

                    <section aria-labelledby="privacy-use">
                        <h2 id="privacy-use">How it is used</h2>
                        <p>
                            Your information is used only to read and respond to your message and to keep a record of the
                            conversation. It is not sold, shared for marketing or used to subscribe you to anything.
                        </p>
                    </section>

                    <section aria-labelledby="privacy-storage">
                        <h2 id="privacy-storage">Where it is stored and processed</h2>
                        <p>
                            Messages are stored in a private data store connected to this website, which is hosted on
                            Vercel. A copy is sent to my inbox as an email notification through Resend, an email delivery
                            service. Access to stored messages is restricted to me.
                        </p>
                    </section>

                    <section aria-labelledby="privacy-cookies">
                        <h2 id="privacy-cookies">Cookies and tracking</h2>
                        <p>
                            This website does not use analytics, advertising or tracking cookies. The only cookie is a
                            strictly necessary session cookie set when the site owner signs in to the private
                            administration area. Fonts are served from this website, so no requests are made to
                            third-party font services.
                        </p>
                    </section>

                    <section aria-labelledby="privacy-technical">
                        <h2 id="privacy-technical">Technical data</h2>
                        <p>
                            Like most websites, the hosting provider may process technical information such as IP
                            addresses and browser details in server logs to deliver and protect the site.
                        </p>
                    </section>

                    <section aria-labelledby="privacy-retention">
                        <h2 id="privacy-retention">How long it is kept</h2>
                        <p>
                            Messages are kept for as long as they are needed to respond and to maintain a record of
                            professional correspondence. You can ask for your message to be deleted at any time.
                        </p>
                    </section>

                    <section aria-labelledby="privacy-choices">
                        <h2 id="privacy-choices">Your choices</h2>
                        <p>
                            You can ask to see, correct or delete the information you submitted by emailing{" "}
                            <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>.
                        </p>
                    </section>

                    <section aria-labelledby="privacy-changes">
                        <h2 id="privacy-changes">Changes to this policy</h2>
                        <p>If these practices change, this page will be updated and the date above will change.</p>
                    </section>
                </div>
            </div>
        </>
    );
}
