export type ExpertiseArea = {
    id: string;
    number: string;
    title: string;
    summary: string;
    problems: string[];
    considerations: string[];
    outcomes: string[];
};

export const expertiseAreas: ExpertiseArea[] = [
    {
        id: "technology-business-strategy",
        number: "01",
        title: "Technology & Business Strategy",
        summary:
            "Aligning technology decisions with business objectives, so investment follows strategy rather than trends.",
        problems: [
            "Technology spending that is hard to connect to business results",
            "Transformation programmes without a clear definition of success",
            "Competing priorities between business and technology teams",
            "Pressure to adopt new technology before the need is clear",
        ],
        considerations: [
            "What outcome needs to improve, and how it will be measured",
            "Where technology creates leverage, and where process or ownership is the real constraint",
            "Whether to build, buy, integrate, partner or wait",
            "Cost, risk, readiness and how reversible each option is",
        ],
        outcomes: [
            "A shared definition of the problem and the outcome",
            "Technology priorities linked to business objectives",
            "Investment decisions with clear trade-offs and success measures",
        ],
    },
    {
        id: "complex-systems-architecture",
        number: "02",
        title: "Complex Systems & Architecture",
        summary:
            "Understanding how processes, people, information and systems interact before deciding what should change.",
        problems: [
            "Operations that stay slow even though individual systems work",
            "Fragmented systems, duplicated data and manual workarounds",
            "Legacy platforms that restrict change",
            "Integration decisions with long-term consequences",
        ],
        considerations: [
            "Where the real constraint sits: process, people, data, software or architecture",
            "What to integrate, centralize, modernize or leave independent",
            "What today's architecture will make easier or harder later",
            "How reliably the system runs, and how well its behaviour can be observed",
        ],
        outcomes: [
            "A clear view of the system behind the problem",
            "An architecture and integration direction tied to the business objective",
            "A sequenced plan for what should change first, next and later",
        ],
    },
    {
        id: "ai-decision-intelligence",
        number: "03",
        title: "AI & Decision Intelligence",
        summary: "Deciding where AI should assist, recommend or automate, and where human judgment must remain.",
        problems: [
            "Pressure to adopt AI without a defined outcome",
            "Pilots that do not scale into everyday operations",
            "Uncertainty about data readiness, risk and governance",
            "AI tools that do not fit existing workflows",
        ],
        considerations: [
            "Which decisions are high-value and information-rich",
            "Where people must keep authority",
            "Data, integration and operating-model readiness",
            "How AI behaviour will be monitored, governed and trusted",
        ],
        outcomes: [
            "AI use cases tied to measurable operational outcomes",
            "A clear split of responsibility between people and AI for key decisions",
            "Governance and architecture that allow AI to scale safely",
        ],
    },
    {
        id: "product-venture-strategy",
        number: "04",
        title: "Product & Venture Strategy",
        summary:
            "Shaping products, platforms and business models where technology is central to the value proposition.",
        problems: [
            "Product ideas that need a viable business and technology model",
            "Platform decisions that affect scalability and cost",
            "Choosing what to build first with limited resources",
            "Turning a business model into a technology roadmap",
        ],
        considerations: [
            "Customer value, revenue model and operating model",
            "Platform architecture and scalability",
            "Build sequence, partnerships and resource constraints",
            "The evidence needed before committing further investment",
        ],
        outcomes: [
            "A product and technology direction linked to the business model",
            "Prioritized roadmaps grounded in real constraints",
            "Clear decision points for further investment",
        ],
    },
];

export type Engagement = {
    title: string;
    text: string;
};

export const engagements: Engagement[] = [
    {
        title: "Strategic Technology Decision Review",
        text: "An objective review of a proposed solution or investment: how the problem is framed, the assumptions behind it, the alternatives and the consequences.",
    },
    {
        title: "Complex System Assessment",
        text: "Mapping people, process, decisions, information, software, data and architecture to find the real constraint.",
    },
    {
        title: "AI & Human Work Design",
        text: "Where AI should assist, recommend or automate, and how it fits existing workflows and decision rights.",
    },
    {
        title: "Architecture & Integration Direction",
        text: "What to integrate, centralize, modernize or leave independent, given the business objective.",
    },
    {
        title: "Build · Buy · Integrate · Partner Review",
        text: "Evaluating implementation models before committing to a path or a long-term dependency.",
    },
];

export const advisoryPrinciples = [
    "The starting point is the outcome, not a preferred platform, model or vendor.",
    "A technically correct solution can still be the wrong system decision.",
    "Before automating a process, ask whether the process itself should change.",
    "AI should fit human judgment and operational reality.",
    "Architecture decisions shape what can change later.",
];
