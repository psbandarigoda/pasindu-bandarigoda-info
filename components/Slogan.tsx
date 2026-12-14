import { slogan } from "@/lib/brand";

type SloganProps = {
    as?: "p" | "h2";
    id?: string;
    display?: boolean;
};

export function Slogan({ as: Tag = "p", id, display = false }: SloganProps) {
    return (
        <Tag className={display ? "slogan slogan--display" : "slogan"} id={id}>
            <strong className="slogan-lead">{slogan.lead}</strong>{" "}
            <span className="slogan-support">{slogan.support}</span>
        </Tag>
    );
}
