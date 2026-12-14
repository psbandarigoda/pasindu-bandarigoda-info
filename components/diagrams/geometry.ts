export function polar(cx: number, cy: number, angleDeg: number, radius: number) {
    const radians = (angleDeg * Math.PI) / 180;
    return {
        x: Math.round((cx + radius * Math.cos(radians)) * 100) / 100,
        y: Math.round((cy + radius * Math.sin(radians)) * 100) / 100,
    };
}

export function radiansToDegrees(radians: number) {
    return (radians * 180) / Math.PI;
}
