import { ENTERTAIN_PASSPORT_URL, NZO_URL } from "./site";

export type Venture = {
    id: string;
    name: string;
    role: string;
    period?: string;
    status: "Active" | "In development";
    url?: string;
    positioning: string;
    areas: string[];
    note?: string;
};

export const ventures: Venture[] = [
    {
        id: "nzo-innovations",
        name: "nZO Innovations (Pvt) Ltd",
        role: "Founder & Director",
        period: "Nov 2020 – Present",
        status: "Active",
        url: NZO_URL,
        positioning:
            "A technology strategy and venture-building company focused on helping businesses solve complex problems, make informed technology investments and develop sustainable digital solutions.",
        areas: [
            "Technology Strategy & Advisory",
            "Business Transformation",
            "Technology Solutions",
            "Product Development",
            "Venture Building",
        ],
    },
    {
        id: "entertain-passport",
        name: "Entertain Passport (Pvt) Ltd",
        role: "Co-Founder & Director",
        period: "May 2026 – Present",
        status: "Active",
        url: ENTERTAIN_PASSPORT_URL,
        positioning:
            "Building a connected entertainment ecosystem that brings experiences, ticketing, reservations and digital access together through technology.",
        areas: [
            "Platform Business",
            "Entertainment Technology",
            "Digital Ecosystems",
            "Business Model Innovation",
        ],
        note: "Entertain Passport is owned and operated by Entertain Passport (Pvt) Ltd, a separate company. Platform development and technology solution design are led by nZO Innovations.",
    },
    {
        id: "nventurelab",
        name: "nVentureLab",
        role: "Product initiative under nZO Innovations",
        status: "In development",
        positioning:
            "A technology-enabled business growth platform designed to support SMEs through a results-aligned technology partnership model.",
        areas: [
            "SME Business Growth",
            "Results as a Service (RaaS)",
            "Digital Transformation",
            "Commerce & Business Operations",
            "Technology-enabled Business Growth",
        ],
    },
];
