type DiagramCaptionProps = {
    id: string;
    number: string;
    title: string;
    message?: string;
    note?: string;
};

export function DiagramCaption({ id, number, title, message, note }: DiagramCaptionProps) {
    return (
        <figcaption className="dg-caption" id={id}>
            <span className="dg-kicker">Framework {number}</span>
            <span className="dg-title">{title}</span>
            {message && <span className="dg-message">{message}</span>}
            {note && <span className="note">{note}</span>}
        </figcaption>
    );
}

export function polar(centre: number, radius: number, angleDeg: number) {
    const rad = (angleDeg * Math.PI) / 180;
    return {
        x: Math.round((centre + radius * Math.cos(rad)) * 100) / 100,
        y: Math.round((centre + radius * Math.sin(rad)) * 100) / 100,
    };
}
