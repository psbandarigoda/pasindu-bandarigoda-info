export const identity = {
    name: "Pasindu Bandarigoda",
    title: "Technology Strategy Advisor",
    positioning: "Complex Systems · Technology-Enabled Problem Solving",
    headline: "I help leaders solve complex problems and make technology a strategic investment.",
    description:
        "I work across business processes, people, software, data, AI and architecture to understand what is really driving a problem, so the technology you invest in supports the outcome you need.",
};

export const slogan = {
    lead: "Business outcomes first.",
    support: "Technology in service of strategy.",
};

export type Audience = {
    role: string;
    focus: string;
};

export const audiences: Audience[] = [
    {
        role: "Founders",
        focus: "Product direction, investment decisions, business models and building for scale.",
    },
    {
        role: "CEOs",
        focus: "Strategy, growth, transformation and the value created by technology investment.",
    },
    {
        role: "CIOs",
        focus: "Digital transformation, governance and the capabilities the organization needs next.",
    },
    {
        role: "CTOs",
        focus: "Architecture, engineering strategy, complex systems and difficult technical decisions.",
    },
    {
        role: "COOs",
        focus: "Operational efficiency, process improvement, automation and operational excellence.",
    },
    {
        role: "Leadership Teams",
        focus: "Strategic alignment, complex decisions and outcomes that last.",
    },
];

export const nzoRelationship =
    "My technology strategy and advisory services are delivered through nZO Innovations (Pvt) Ltd, where we help organizations make informed technology decisions and translate those decisions into sustainable business solutions.";

export const objectivityNote =
    "Recommendations start from the problem, not from a preferred platform or delivery model. Where nZO Innovations could also support implementation, I say so openly, and you remain free to choose any delivery partner.";

export const employerNote =
    "IFS is shown as professional employment experience and does not endorse my work through nZO Innovations or Entertain Passport.";

export const affiliations = [
    { name: "nZO Innovations (Pvt) Ltd", role: "Founder & Director" },
    { name: "Entertain Passport (Pvt) Ltd", role: "Co-Founder & Director" },
    { name: "IFS", role: "Senior Software Engineer, Platform Infrastructure" },
    { name: "Informatics Institute of Technology", role: "Visiting Lecturer & Research Supervisor" },
    { name: "BrAIN Labs Inc.", role: "Researcher" },
];

export type NavItem = {
    href: string;
    label: string;
};

export const primaryNav: NavItem[] = [
    { href: "/about", label: "About" },
    { href: "/expertise", label: "Expertise" },
    { href: "/track-record", label: "Track Record" },
    { href: "/ventures", label: "Ventures" },
    { href: "/insights", label: "Insights" },
    { href: "/connect", label: "Connect" },
];

export const secondaryNav: NavItem[] = [
    { href: "/research", label: "Research & Academia" },
    { href: "/privacy", label: "Privacy Policy" },
];
