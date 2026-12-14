const statusClass = {
    Completed: "status--completed",
    "In progress": "status--in-progress",
    Proposed: "status--proposed",
    Active: "status--active",
    "In development": "status--in-development",
    Ongoing: "status--ongoing",
} as const;

export type Status = keyof typeof statusClass;

export function StatusLabel({ status }: { status: Status }) {
    return <span className={`status ${statusClass[status]}`}>{status}</span>;
}
