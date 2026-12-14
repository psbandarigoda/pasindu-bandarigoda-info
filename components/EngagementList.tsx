import Image from "next/image";
import type { ProfessionalEngagement } from "@/lib/research";
import { ArrowLink } from "./ArrowLink";

type EngagementListProps = {
    items: ProfessionalEngagement[];
    variant?: "compact" | "detailed";
};

export function EngagementList({ items, variant = "compact" }: EngagementListProps) {
    if (items.length === 0) {
        return null;
    }

    const detailed = variant === "detailed";
    const sizes = detailed
        ? "(min-width: 1200px) 560px, (min-width: 768px) 45vw, 100vw"
        : "(min-width: 1200px) 270px, (min-width: 768px) 45vw, 100vw";

    return (
        <ul className={`engagement-grid${detailed ? " engagement-grid--wide" : ""}`}>
            {items.map((item) => {
                const image = item.images[0];
                return (
                    <li key={item.id} className="engagement">
                        {image && (
                            <div className="engagement-media">
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    width={image.width}
                                    height={image.height}
                                    sizes={sizes}
                                    className={image.fit === "contain" ? "is-contain" : undefined}
                                />
                            </div>
                        )}
                        <div className="engagement-body">
                            <p className="engagement-category">{item.category}</p>
                            <h3 className="engagement-title">{item.title}</h3>
                            <p className="engagement-meta">
                                {item.organization} · {item.date}
                            </p>
                            {detailed && <p className="engagement-description">{item.description}</p>}
                            {detailed && item.href && (
                                <p>
                                    <ArrowLink href={item.href} external>
                                        View institutional reference
                                    </ArrowLink>
                                </p>
                            )}
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}
