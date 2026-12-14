import { identity } from "./brand";
import type { Insight } from "./insights";
import { categoryLabel } from "./insights";
import {
    ENTERTAIN_PASSPORT_URL,
    LINKEDIN_URL,
    NZO_URL,
    OWNER_EMAIL,
    PHONE_E164,
    PROFILE_IMAGE_URL,
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_URL,
    TOPMATE_URL,
    absoluteUrl,
} from "./site";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const NZO_ID = `${SITE_URL}/#nzo-innovations`;
export const ENTERTAIN_PASSPORT_ID = `${SITE_URL}/#entertain-passport`;

export function siteJsonLd() {
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": WEBSITE_ID,
                url: SITE_URL,
                name: SITE_NAME,
                description: SITE_DESCRIPTION,
                inLanguage: "en",
                publisher: { "@id": PERSON_ID },
            },
            {
                "@type": "Person",
                "@id": PERSON_ID,
                name: identity.name,
                url: SITE_URL,
                image: PROFILE_IMAGE_URL,
                jobTitle: identity.title,
                description: SITE_DESCRIPTION,
                email: `mailto:${OWNER_EMAIL}`,
                telephone: PHONE_E164,
                sameAs: [LINKEDIN_URL, TOPMATE_URL],
                worksFor: { "@id": NZO_ID },
                affiliation: [{ "@id": ENTERTAIN_PASSPORT_ID }],
                alumniOf: [
                    { "@type": "CollegeOrUniversity", name: "University of Westminster" },
                    { "@type": "CollegeOrUniversity", name: "Sri Lanka Institute of Information Technology" },
                ],
                knowsAbout: [
                    "Technology Strategy",
                    "Complex Systems",
                    "Enterprise Architecture",
                    "AI Strategy",
                    "Decision Intelligence",
                    "Product and Venture Strategy",
                ],
            },
            {
                "@type": "Organization",
                "@id": NZO_ID,
                name: "nZO Innovations (Pvt) Ltd",
                alternateName: "nZO Innovations",
                url: NZO_URL,
                founder: { "@id": PERSON_ID },
            },
            {
                "@type": "Organization",
                "@id": ENTERTAIN_PASSPORT_ID,
                name: "Entertain Passport (Pvt) Ltd",
                alternateName: "Entertain Passport",
                url: ENTERTAIN_PASSPORT_URL,
                founder: { "@id": PERSON_ID },
            },
        ],
    };
}

export type Crumb = {
    name: string;
    path: string;
};

export function breadcrumbJsonLd(crumbs: Crumb[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: absoluteUrl(crumb.path),
        })),
    };
}

export function articleJsonLd(insight: Insight) {
    const url = absoluteUrl(insight.href);
    return {
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": `${url}#article`,
        headline: insight.title,
        description: insight.description,
        image: PROFILE_IMAGE_URL,
        datePublished: insight.published,
        dateModified: insight.updated,
        author: { "@type": "Person", "@id": PERSON_ID, name: identity.name, url: SITE_URL },
        publisher: { "@type": "Person", "@id": PERSON_ID, name: identity.name },
        mainEntityOfPage: url,
        articleSection: insight.categories.map(categoryLabel),
        keywords: insight.keywords,
        inLanguage: "en",
    };
}

export function advisoryServiceJsonLd() {
    return {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Technology Strategy & Advisory",
        serviceType: "Technology strategy advisory",
        url: absoluteUrl("/expertise"),
        provider: { "@id": NZO_ID },
        description:
            "Technology strategy and advisory services delivered through nZO Innovations (Pvt) Ltd: technology and business strategy, complex systems and architecture, AI and decision intelligence, and product and venture strategy.",
    };
}
