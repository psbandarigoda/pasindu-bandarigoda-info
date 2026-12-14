import { audiences } from "@/lib/brand";

export function AudienceGrid() {
    return (
        <ul className="audience-grid">
            {audiences.map((audience) => (
                <li key={audience.role} className="audience-item">
                    <h3 className="audience-role">{audience.role}</h3>
                    <p className="audience-focus">{audience.focus}</p>
                </li>
            ))}
        </ul>
    );
}
