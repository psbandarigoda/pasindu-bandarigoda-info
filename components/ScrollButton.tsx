"use client";

import { useEffect, useRef, useState } from "react";

type Direction = "down" | "up";

const STEP_TARGETS = "main > *:not(script), .site-footer";

export function ScrollButton() {
    const [direction, setDirection] = useState<Direction | null>(null);
    const lastStep = useRef({ top: 0, time: 0 });

    useEffect(() => {
        const update = () => {
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            if (maxScroll <= 2) {
                setDirection(null);
            } else {
                setDirection(window.scrollY >= maxScroll - 2 ? "up" : "down");
            }
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, []);

    const onClick = () => {
        const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
        if (direction === "up") {
            window.scrollTo({ top: 0, behavior });
            return;
        }

        const headerHeight = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
        const screenHeight = window.innerHeight - headerHeight;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        // Repeated clicks during a smooth scroll continue from where the previous click was heading.
        const from = Date.now() - lastStep.current.time < 800 ? Math.max(window.scrollY, lastStep.current.top) : window.scrollY;
        // Sections already fully on screen are skipped, so a short band below the hero doesn't cost a click.
        const screenBottom = from + window.innerHeight;
        const nextSection = Array.from(document.querySelectorAll<HTMLElement>(STEP_TARGETS))
            .filter((element) => element.offsetHeight > 0)
            .map((element) => {
                const top = element.getBoundingClientRect().top + window.scrollY;
                return { top: top - headerHeight, bottom: top + element.offsetHeight };
            })
            .find((section) => section.top > from + 2 && section.bottom > screenBottom + 2)?.top;
        let target = from + screenHeight * 0.9;
        if (nextSection !== undefined) {
            // Equal steps through the rest of a long section, until the screen ends exactly where the next section
            // starts; the next click brings that section to the top. Gaps up to 64px are section padding.
            const rest = nextSection - screenHeight - from;
            target = rest > 64 ? from + rest / Math.ceil(rest / screenHeight) : nextSection;
        }
        const top = Math.min(Math.round(target), maxScroll);
        lastStep.current = { top, time: Date.now() };
        window.scrollTo({ top, behavior });
    };

    return (
        <button
            className={`scroll-button${direction ? " is-visible" : ""}${direction === "up" ? "" : " is-down"}`}
            type="button"
            aria-label={direction === "up" ? "Back to top" : "Scroll to the next section"}
            onClick={onClick}
        >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
        </button>
    );
}
