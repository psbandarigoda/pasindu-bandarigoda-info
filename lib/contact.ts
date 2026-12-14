export const contactInterests = [
    "Technology Strategy & Advisory",
    "Business & Strategic Partnerships",
    "Product & Venture Collaboration",
    "Speaking & Research",
    "Professional Networking",
    "Other Professional Opportunities",
] as const;

export type ContactInterest = (typeof contactInterests)[number];

export const ADVISORY_INTEREST: ContactInterest = "Technology Strategy & Advisory";

export const contactRegions = [
    "Sri Lanka",
    "United Kingdom",
    "Europe",
    "United States",
    "Australia",
    "Middle East / UAE",
    "Asia Pacific",
    "Other",
];

export const contactLimits = {
    name: 120,
    email: 254,
    organization: 160,
    role: 120,
    region: 80,
    message: 5000,
    detail: 1500,
};

export const MESSAGE_MIN_LENGTH = 10;

/** Submissions completed faster than this are treated as automated. */
export const MIN_FILL_MS = 2500;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isContactInterest(value: string): value is ContactInterest {
    return (contactInterests as readonly string[]).includes(value);
}
