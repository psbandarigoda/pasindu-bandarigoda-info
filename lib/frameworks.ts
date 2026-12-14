export const frameworkNote =
    "Working models I use to structure thinking. They are not presented as validated or universal methods.";

export const businessSystem = {
    number: "01",
    title: "Business as a System",
    centre: "Business value",
    parts: ["Leadership", "People", "Processes", "Technology", "Finance", "Market"],
    message:
        "A business is an interconnected system. Changing one component can affect the behaviour and outcomes of the entire organization.",
};

export type LoopStep = {
    number: string;
    short: string;
    title: string;
    text: string;
};

export const problemToOutcome: {
    number: string;
    title: string;
    steps: LoopStep[];
    feedback: string;
    note: string;
} = {
    number: "02",
    title: "From Problems to Outcomes",
    steps: [
        {
            number: "01",
            short: "Context",
            title: "Understand the business context",
            text: "Objectives, constraints, stakeholders and how the business creates value.",
        },
        {
            number: "02",
            short: "Problem",
            title: "Identify the real problem",
            text: "Separate symptoms from causes across process, people, data, software and architecture.",
        },
        {
            number: "03",
            short: "Options",
            title: "Evaluate strategic options",
            text: "Compare realistic alternatives, including changes that need no new technology.",
        },
        {
            number: "04",
            short: "Decide",
            title: "Make informed technology decisions",
            text: "Decide what technology should do, with clear trade-offs and success measures.",
        },
        {
            number: "05",
            short: "Implement",
            title: "Implement sustainable solutions",
            text: "Deliver in a sequence the organization can absorb, operate and maintain.",
        },
        {
            number: "06",
            short: "Measure",
            title: "Measure business outcomes",
            text: "Track the result against the original objective.",
        },
    ],
    feedback: "What is learned from the outcome feeds back into the next decision.",
    note: "A guiding sequence, not a rigid process. Steps overlap and repeat as understanding improves.",
};

export const strategicInvestment = {
    number: "03",
    title: "Technology as a Strategic Investment",
    solutionFirst: {
        label: "Solution-first",
        steps: ["Technology", "Implementation", "Cost", "Uncertain value"],
    },
    outcomeFirst: {
        label: "Outcome-first",
        steps: ["Business objective", "Strategic decision", "Technology enablement", "Measurable business value"],
    },
    message: "Technology is not the objective. Business value is.",
    note: "Cost matters in both approaches. The difference is whether value is defined before the investment is made.",
};

export type ValueStep = {
    title: string;
    text: string;
};

export const valueCreation: {
    number: string;
    title: string;
    steps: ValueStep[];
    feedback: string;
} = {
    number: "04",
    title: "Business Value Creation Model",
    steps: [
        { title: "Business understanding", text: "How the business creates value, and what constrains it." },
        { title: "Strategic decisions", text: "Choices about priorities, investment and trade-offs." },
        { title: "Technology enablement", text: "Technology chosen and designed to support those decisions." },
        { title: "Operational improvement", text: "Processes, people and systems working better together." },
        { title: "Business value", text: "Measurable results in revenue, cost, risk, speed or experience." },
        { title: "Sustainable growth", text: "Value that lasts because the system can keep improving." },
    ],
    feedback: "Results and lessons feed back into business understanding.",
};
