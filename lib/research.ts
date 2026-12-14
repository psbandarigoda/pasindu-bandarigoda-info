export const researchDirection = {
    title: "Enterprise Decision Intelligence",
    status: "Emerging research direction",
    description:
        "Research exploring how human judgment, AI, software systems, information and organizational processes can work together to improve complex enterprise decisions and operations. It is a developing direction, not an established discipline.",
};

export const researchInterests = [
    "Human judgment under uncertainty",
    "Human–AI collaboration in operations",
    "Enterprise systems and information flow",
    "Decision support and technology direction",
    "AI adoption as an operating-model problem",
    "Build, buy, integrate or partner decisions",
    "Cognitive load, trust and automation bias",
];

export type ResearchItem = {
    title: string;
    context: string;
    period?: string;
    status: "Ongoing" | "Completed";
};

export const ongoingResearch: ResearchItem[] = [
    {
        title: "Towards Tiny Transformers",
        context: "BrAIN Labs Inc. · Researcher",
        period: "2025 – Present",
        status: "Ongoing",
    },
    {
        title: "Towards Neuro-Inspired Enterprise Intelligence: Computational Models of Human Cognition for Next-Generation Decision Support Systems",
        context: "Personal research programme",
        status: "Ongoing",
    },
];

export const completedResearch: ResearchItem[] = [];

export type Publication = {
    title: string;
    venue: string;
    year: string;
    href?: string;
};

export const publications: Publication[] = [];

export type AcademicRole = {
    title: string;
    organization: string;
    period: string;
    highlights: string[];
};

export const academicRoles: AcademicRole[] = [
    {
        title: "Visiting Lecturer, Research Supervisor & Viva Panel Examiner",
        organization: "Informatics Institute of Technology (IIT)",
        period: "2026 – Present",
        highlights: [
            "Undergraduate and master's student supervision, examination and research guidance.",
            "Guest lectures connecting industry practice with structured analysis.",
        ],
    },
    {
        title: "Researcher",
        organization: "BrAIN Labs Inc.",
        period: "2025 – Present",
        highlights: ["Towards Tiny Transformers (ongoing research)."],
    },
];

export const supervisedResearch = [
    "Towards Secure and Adaptive Knowledge Evolution for Retrieval-Augmented Generation over Continuously Evolving Enterprise Knowledge",
    "An Intelligent Framework for Client-Specific Business Rule Validation in ERP Master Data Migration",
    "Towards Reliable and Context-Aware Emotion Intelligence for Sinhala Customer Support Conversations",
    "Intelligent Decision Support for Fair and Adaptive Revenue Allocation in Collaborative Travel Booking Platforms",
    "Enhancing MRI Image Segmentation Through Quantization and AI-Powered Algorithms for Clinical Efficiency",
    "CCTV-Based Enhanced Public Security Management System for Sri Lanka",
];

export type EngagementImage = {
    src: string;
    alt: string;
    width: number;
    height: number;
    fit?: "cover" | "contain";
};

export type ProfessionalEngagement = {
    id: string;
    category: "Guest lecture" | "Workshop" | "Academic service";
    title: string;
    organization: string;
    date: string;
    description: string;
    images: EngagementImage[];
    href?: string;
};

export const professionalEngagements: ProfessionalEngagement[] = [
    {
        id: "kdu-dsa",
        category: "Guest lecture",
        title: "Data Structures & Algorithms",
        organization: "General Sir John Kotelawala Defence University (KDU)",
        date: "Aug 2024",
        description: "Guest lecture to 300+ undergraduate students on foundational software concepts.",
        images: [
            {
                src: "/assets/images/portfolio/kdu-segp-flyer.jpg",
                alt: "KDU SEGP 3.0 guest lecture flyer featuring Pasindu Bandarigoda",
                width: 1080,
                height: 1080,
                fit: "contain",
            },
            {
                src: "/assets/images/portfolio/kdu-session-news.png",
                alt: "KDU Faculty of Computing news article covering the SEGP 3.0 session",
                width: 2203,
                height: 1290,
            },
        ],
        href: "https://foc.kdu.ac.lk/news/segp-3-0-building-blocks-of-software-data-structures-and-algorithms/",
    },
    {
        id: "iit-dsa",
        category: "Guest lecture",
        title: "Data Structures & Algorithms",
        organization: "Informatics Institute of Technology (IIT)",
        date: "2024",
        description: "Guest lecture to 150+ students connecting enterprise engineering practice with academic foundations.",
        images: [
            {
                src: "/assets/images/portfolio/iit-guest-lecture.jpg",
                alt: "Pasindu Bandarigoda delivering a guest lecture at IIT",
                width: 2048,
                height: 1270,
            },
        ],
    },
    {
        id: "coderally",
        category: "Workshop",
        title: "Competitive Programming Workshop",
        organization: "IEEE Computer Society – IIT Student Branch (CODERALLY 6.0)",
        date: "Jul 2023",
        description: "Workshop speaker on structured problem-solving for software engineers.",
        images: [
            {
                src: "/assets/images/portfolio/iit-coderally-audience.jpg",
                alt: "CODERALLY 6.0 workshop audience at IIT",
                width: 2048,
                height: 1365,
            },
            {
                src: "/assets/images/portfolio/coderally-speaker-flyer.jpg",
                alt: "CODERALLY 6.0 speaker flyer for Pasindu Bandarigoda",
                width: 2160,
                height: 2700,
                fit: "contain",
            },
        ],
    },
    {
        id: "nsbm-hackathon",
        category: "Academic service",
        title: "Inter-University Hackathon Judge",
        organization: "NSBM Green University",
        date: "2025",
        description: "Invited judge for inter-university hackathon projects.",
        images: [
            {
                src: "/assets/images/portfolio/nsbm-hackathon-judge.jpg",
                alt: "Pasindu Bandarigoda judging at the NSBM inter-university hackathon",
                width: 2048,
                height: 1365,
            },
            {
                src: "/assets/images/portfolio/nsbm-hackathon-workshop.jpg",
                alt: "Collaborative hackathon evaluation session at NSBM",
                width: 2048,
                height: 1365,
            },
        ],
    },
];
