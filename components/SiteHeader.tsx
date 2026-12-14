"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { identity, primaryNav } from "@/lib/brand";

function isActive(pathname: string, href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const toggleRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    useEffect(() => {
        if (!open) {
            return;
        }
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
                toggleRef.current?.focus();
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [open]);

    return (
        <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
            <div className="shell header-inner">
                <Link className="brand" href="/">
                    <span className="brand-name">{identity.name}</span>
                </Link>

                <button
                    ref={toggleRef}
                    className="nav-toggle"
                    type="button"
                    aria-expanded={open}
                    aria-controls="site-nav"
                    onClick={() => setOpen((current) => !current)}
                >
                    <span className="nav-toggle-label">{open ? "Close" : "Menu"}</span>
                    <span className="nav-toggle-icon" aria-hidden="true" />
                    <span className="sr-only">navigation</span>
                </button>

                <nav id="site-nav" className={`site-nav${open ? " is-open" : ""}`} aria-label="Primary">
                    <ul className="nav-list">
                        {primaryNav.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={`nav-link${item.href === "/connect" ? " nav-link--cta" : ""}`}
                                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                                    onClick={() => setOpen(false)}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
}
