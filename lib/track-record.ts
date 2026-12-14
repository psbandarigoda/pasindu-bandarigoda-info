export type Metric = {
    value: string;
    label: string;
    context?: string;
};

export const headlineMetrics: Metric[] = [
    {
        value: "7+",
        label: "years across enterprise technology, research and founder work",
        context: "Including IFS and Zilingo",
    },
    {
        value: "5+",
        label: "strategic partners",
    },
    {
        value: "2",
        label: "companies founded and co-founded",
        context: "nZO Innovations · Entertain Passport",
    },
];

export const experienceSummary = "7+ years across enterprise technology, research and founder/operator work.";

export type CaseStatus = "Completed" | "In progress" | "Proposed";

export type CaseStudy = {
    id: string;
    title: string;
    organization: string;
    area: string;
    status: CaseStatus;
    summary: string;
    challenge: string;
    problem: string;
    considerations: string[];
    approach: string;
    contribution: string;
    outcomes: string[];
    teamNote?: string;
    lessons: string;
};

export const caseStudies: CaseStudy[] = [
    {
        id: "platform-capability-enablement",
        title: "Enterprise platform capability enablement",
        organization: "IFS",
        area: "Platform engineering",
        status: "Completed",
        summary: "Scaling platform knowledge across a large global R&D organization without fragmenting standards.",
        challenge:
            "A shared monitoring and logging platform needed consistent understanding across a large global R&D organization, spanning on-premises and cloud deployments.",
        problem:
            "Understanding of logging, alerting and diagnostics was uneven across teams, which slowed incident resolution. The constraint was shared capability, not tooling.",
        considerations: [
            "Ad-hoc peer support and tribal knowledge",
            "Documentation-only enablement",
            "Structured technical enablement with training media and operating guidance",
            "Reducing dependency on a small group of specialists",
        ],
        approach:
            "Structured platform enablement: translating complex observability architecture into shared organizational capability through training, documentation and scalable technical practice.",
        contribution:
            "Platform engineer responsible for the design, content and delivery of technical enablement for global R&D audiences.",
        outcomes: [
            "Enabled 600+ global R&D engineers to operate and troubleshoot the shared enterprise monitoring platform through training videos, documentation and deep technical sessions.",
        ],
        lessons:
            "When a capable platform is under-used, the constraint is often shared understanding. Enablement can be the highest-leverage investment.",
    },
    {
        id: "monitoring-automation",
        title: "Reducing operational noise through monitoring automation",
        organization: "IFS",
        area: "Site reliability",
        status: "Completed",
        summary: "Applying automation where it reduces alert volume without weakening visibility into critical systems.",
        challenge:
            "On-call load from platform monitoring and alerting was consuming specialist capacity and increasing operational noise.",
        problem:
            "Alert volume was driven by repeatable, high-noise patterns. The question was where automation could reduce that volume while preserving coverage of critical failures.",
        considerations: [
            "Keep visibility of critical failure modes",
            "Automate only patterns that are well understood",
            "Free specialist capacity for higher-value work",
        ],
        approach:
            "Automate monitoring and alerting workflows for high-noise, high-volume patterns to restore signal quality and reduce on-call burden.",
        contribution:
            "Software engineer working with Site Reliability Engineering on end-to-end monitoring and alerting automation.",
        outcomes: ["SRE on-call alerts reduced by approximately 50%."],
        teamNote: "A team outcome, delivered together with Site Reliability Engineering colleagues.",
        lessons:
            "Automation works best on problems that are already well understood. Reducing noise also protects attention for the alerts that matter.",
    },
    {
        id: "architecture-translation",
        title: "Translating architecture for customer-facing decisions",
        organization: "IFS",
        area: "Pre-sales enablement",
        status: "Completed",
        summary: "Making complex platform architecture usable in commercial conversations.",
        challenge:
            "Customer-facing teams needed a clear account of the monitoring architecture that non-technical stakeholders could use in commercial and solution conversations.",
        problem:
            "Technical depth alone did not help. The gap was between architectural accuracy and decision clarity for commercial stakeholders.",
        considerations: [
            "Keep the architecture accurate",
            "Reduce cognitive load for non-specialist audiences",
            "Frame capability, trade-offs and value in business language",
        ],
        approach:
            "Non-technical enablement that preserved architectural integrity while framing capability, trade-offs and value for customer-facing teams.",
        contribution:
            "Technical contributor translating monitoring architecture into decision-ready narratives for pre-sales enablement.",
        outcomes: [
            "Delivered pre-sales enablement that made the monitoring architecture usable in customer-facing conversations.",
        ],
        lessons: "Architecture only helps a decision when the people making it can understand it.",
    },
    {
        id: "observability-cost-ownership",
        title: "Observability cost and ownership",
        organization: "IFS",
        area: "Platform operations · FinOps",
        status: "In progress",
        summary: "Connecting platform cost to the teams and sources responsible for it, with evidence they can act on.",
        challenge:
            "High-volume logging across services was driving observability platform cost without clear ownership.",
        problem:
            "Cost was visible as a platform total but not connected to the teams and log sources behind it. Without evidence, nobody could act on it.",
        considerations: [
            "Continue absorbing cost without owner accountability",
            "One-off manual clean-ups without reusable evidence",
            "Systematic identification of the largest sources, with evidence, owner handoff and proof of cost impact",
        ],
        approach:
            "A staged operating model: identify the largest sources, give each owning team evidence and fix guidance, make the cost visible, and document a reusable method for the remaining services.",
        contribution:
            "Leading the initiative: coordinating the workstreams and connecting observability engineering with financial operations and team accountability.",
        outcomes: [
            "Work in progress. Identification, evidence and cost-visibility work is under way.",
            "Cost reduction will be reported once it is proven, not before.",
        ],
        lessons: "Cost problems are often ownership problems. Making cost visible to the people who can change it is part of the solution.",
    },
    {
        id: "ai-assurance-proposal",
        title: "Enterprise AI assurance",
        organization: "IFS",
        area: "AI & platform strategy",
        status: "Proposed",
        summary: "Verifying that AI services behave correctly, not only that they are running.",
        challenge:
            "AI services can be monitored for availability and performance, but whether AI models and agents behave correctly is much harder to verify centrally.",
        problem:
            "Technical health is not the same as correct behaviour. An AI agent can respond successfully and still take the wrong business action.",
        considerations: [
            "Continue with team-local AI monitoring",
            "Build a separate AI observability stack that duplicates existing platforms",
            "Extend existing observability foundations with a small, shared set of assurance signals",
            "Protect privacy and compliance boundaries, and avoid unnecessary platform spend",
        ],
        approach:
            "Proposed structured discovery and a time-boxed proof of concept on one representative workflow, with wider rollout deferred until value, overhead and safe data handling are proven.",
        contribution:
            "Author of the cross-team proposal: problem framing, architecture direction, proof-of-concept design and decision requests.",
        outcomes: [
            "Proposal prepared for cross-team discovery. No rollout or results are claimed.",
        ],
        lessons: "Measure whether a system does the right thing, not only whether it is running.",
    },
];

export type Role = {
    title: string;
    organization: string;
    period: string;
    highlights: string[];
};

export const professionalHistory: Role[] = [
    {
        title: "Senior Software Engineer, Platform Infrastructure",
        organization: "IFS",
        period: "Oct 2023 – Present",
        highlights: [
            "Enabled 600+ global R&D engineers on the shared monitoring and logging platform through structured technical enablement.",
            "Leading work on observability cost and ownership, connecting platform engineering with financial operations and team accountability.",
            "Authored a cross-team proposal on enterprise AI assurance: problem framing, architecture direction and proof-of-concept design.",
            "Member of an internal AI research guild, contributing to enterprise AI initiatives.",
            "Standardized platform CI/CD, test automation and deployment practice for on-premises and cloud deployments.",
            "Contributed to MLOps architecture: monitoring, CI/CD and safety validation for machine-learning services.",
            "Contributed to platform architecture initiatives, including upgrade and backward-compatibility work.",
            "Delivered technical workshops for R&D new joiners; conducted engineering interviews and mentoring.",
        ],
    },
    {
        title: "Software Engineer, Platform Infrastructure",
        organization: "IFS",
        period: "Mar 2022 – Sep 2023",
        highlights: [
            "Reduced SRE on-call alerts by ~50% through end-to-end monitoring and alerting automation, working with Site Reliability Engineering.",
            "Created training materials and documentation for internal teams and external customers.",
            "Managed on-premises and cloud environments for critical systems.",
        ],
    },
    {
        title: "Associate Software Engineer",
        organization: "Zilingo",
        period: "Jan 2020 – Jan 2021",
        highlights: [
            "Contributed to zFactory, a manufacturing operations platform for apparel production spanning software, real-time information and platform systems.",
            "Built client-wise provisioning automation that reduced provisioning and configuration time by ~80%.",
        ],
    },
    {
        title: "Software Engineer Intern",
        organization: "nCinga Innovations",
        period: "Jun 2019 – Dec 2019",
        highlights: [
            "Built Java REST APIs and Elasticsearch and MongoDB microservices enabling real-time access across 100+ devices.",
            "Developed hybrid mobile applications used by 1,000+ users collecting 1M+ data points per day.",
        ],
    },
];

export type EducationItem = {
    credential: string;
    institution: string;
    status: string;
};

export const education: EducationItem[] = [
    {
        credential: "MSc Software Engineering",
        institution: "University of Westminster (UK)",
        status: "Completed",
    },
    {
        credential: "BSc (Hons) Information Technology",
        institution: "Sri Lanka Institute of Information Technology (SLIIT)",
        status: "Completed",
    },
];
