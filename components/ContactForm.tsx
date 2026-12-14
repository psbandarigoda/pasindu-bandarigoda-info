"use client";

import Link from "next/link";
import { type ChangeEvent, type FormEvent, useEffect, useRef, useState } from "react";
import {
    ADVISORY_INTEREST,
    EMAIL_PATTERN,
    MESSAGE_MIN_LENGTH,
    contactInterests,
    contactLimits,
    contactRegions,
} from "@/lib/contact";
import { OWNER_EMAIL } from "@/lib/site";

type RequiredField = "name" | "email" | "interest" | "message";
type Errors = Partial<Record<RequiredField, string>>;
type Status = { type: "idle" | "loading" | "success" | "error"; message: string };

const REQUIRED_FIELDS: RequiredField[] = ["name", "email", "interest", "message"];

function readField(data: FormData, key: string) {
    return String(data.get(key) ?? "").trim();
}

function validate(values: Record<RequiredField, string>): Errors {
    const errors: Errors = {};
    if (!values.name) {
        errors.name = "Enter your name.";
    }
    if (!values.email) {
        errors.email = "Enter your email address.";
    } else if (!EMAIL_PATTERN.test(values.email)) {
        errors.email = "Enter an email address in the format name@example.com.";
    }
    if (!values.interest) {
        errors.interest = "Choose the area this relates to.";
    }
    if (values.message.length < MESSAGE_MIN_LENGTH) {
        errors.message = "Tell me a little about what you would like to discuss.";
    }
    return errors;
}

export function ContactForm() {
    const [errors, setErrors] = useState<Errors>({});
    const [status, setStatus] = useState<Status>({ type: "idle", message: "" });
    const [interest, setInterest] = useState("");
    const startedAt = useRef(0);

    useEffect(() => {
        startedAt.current = Date.now();
    }, []);

    const clearError = (event: ChangeEvent<HTMLFormElement>) => {
        const name = event.target.name as RequiredField;
        if (errors[name]) {
            setErrors((current) => ({ ...current, [name]: undefined }));
        }
    };

    const describedBy = (field: RequiredField, hint?: string) =>
        [hint, errors[field] ? `contact-${field}-error` : undefined].filter(Boolean).join(" ") || undefined;

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);

        const required = {
            name: readField(data, "name"),
            email: readField(data, "email"),
            interest: readField(data, "interest"),
            message: readField(data, "message"),
        };
        const nextErrors = validate(required);
        setErrors(nextErrors);

        const firstInvalid = REQUIRED_FIELDS.find((field) => nextErrors[field]);
        if (firstInvalid) {
            setStatus({ type: "error", message: "Please correct the highlighted fields." });
            form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
            return;
        }

        setStatus({ type: "loading", message: "Sending your message…" });

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...required,
                    organization: readField(data, "organization"),
                    role: readField(data, "role"),
                    region: readField(data, "region"),
                    affected: readField(data, "affected"),
                    desired_outcome: readField(data, "desired_outcome"),
                    already_tried: readField(data, "already_tried"),
                    timeline: readField(data, "timeline"),
                    website: readField(data, "website"),
                    elapsed_ms: Date.now() - startedAt.current,
                }),
            });

            if (!response.ok) {
                setStatus({
                    type: "error",
                    message: `Your message could not be sent. Please email ${OWNER_EMAIL} directly.`,
                });
                return;
            }

            form.reset();
            setInterest("");
            setStatus({
                type: "success",
                message: "Thank you. Your message has been received. I respond within 48 hours.",
            });
        } catch {
            setStatus({
                type: "error",
                message: `Network error. Please check your connection or email ${OWNER_EMAIL} directly.`,
            });
        }
    }

    const statusClass =
        status.type === "success"
            ? " is-success"
            : status.type === "error"
              ? " is-error"
              : status.type === "loading"
                ? " is-loading"
                : "";

    return (
        <form className="form" onSubmit={handleSubmit} onChange={clearError} noValidate aria-describedby="contact-form-intro">
            <p className="form-intro" id="contact-form-intro">
                All fields are required unless marked optional.
            </p>

            <div className="form-row">
                <div className="field">
                    <label className="field-label" htmlFor="contact-name">
                        Name
                    </label>
                    <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        maxLength={contactLimits.name}
                        required
                        aria-invalid={errors.name ? true : undefined}
                        aria-describedby={describedBy("name")}
                    />
                    {errors.name && (
                        <p className="field-error" id="contact-name-error">
                            {errors.name}
                        </p>
                    )}
                </div>
                <div className="field">
                    <label className="field-label" htmlFor="contact-email">
                        Email
                    </label>
                    <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        maxLength={contactLimits.email}
                        required
                        aria-invalid={errors.email ? true : undefined}
                        aria-describedby={describedBy("email")}
                    />
                    {errors.email && (
                        <p className="field-error" id="contact-email-error">
                            {errors.email}
                        </p>
                    )}
                </div>
            </div>

            <div className="form-row">
                <div className="field">
                    <label className="field-label" htmlFor="contact-organization">
                        Company <span className="optional">(optional)</span>
                    </label>
                    <input
                        id="contact-organization"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        maxLength={contactLimits.organization}
                    />
                </div>
                <div className="field">
                    <label className="field-label" htmlFor="contact-role">
                        Role <span className="optional">(optional)</span>
                    </label>
                    <input
                        id="contact-role"
                        name="role"
                        type="text"
                        autoComplete="organization-title"
                        maxLength={contactLimits.role}
                    />
                </div>
            </div>

            <div className="field">
                <label className="field-label" htmlFor="contact-interest">
                    Area of interest
                </label>
                <div className="select-wrap">
                    <select
                        id="contact-interest"
                        name="interest"
                        required
                        value={interest}
                        onChange={(event) => setInterest(event.target.value)}
                        aria-invalid={errors.interest ? true : undefined}
                        aria-describedby={describedBy(
                            "interest",
                            interest === ADVISORY_INTEREST ? "contact-interest-hint" : undefined,
                        )}
                    >
                        <option value="">Choose an area</option>
                        {contactInterests.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                </div>
                {interest === ADVISORY_INTEREST && (
                    <p className="field-hint" id="contact-interest-hint">
                        Advisory engagements are delivered through nZO Innovations (Pvt) Ltd.
                    </p>
                )}
                {errors.interest && (
                    <p className="field-error" id="contact-interest-error">
                        {errors.interest}
                    </p>
                )}
            </div>

            <div className="field">
                <label className="field-label" htmlFor="contact-message">
                    Message
                </label>
                <textarea
                    id="contact-message"
                    name="message"
                    maxLength={contactLimits.message}
                    required
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={describedBy("message", "contact-message-hint")}
                />
                <p className="field-hint" id="contact-message-hint">
                    The problem, decision or opportunity you would like to discuss.
                </p>
                {errors.message && (
                    <p className="field-error" id="contact-message-error">
                        {errors.message}
                    </p>
                )}
            </div>

            <details className="form-details">
                <summary>Add context for a technology decision (optional)</summary>
                <div className="form-details-body">
                    <div className="field">
                        <label className="field-label" htmlFor="contact-affected">
                            Business or operational area affected <span className="optional">(optional)</span>
                        </label>
                        <input
                            id="contact-affected"
                            name="affected"
                            type="text"
                            maxLength={contactLimits.detail}
                            placeholder="For example: operations, product, platform, customer delivery"
                        />
                    </div>
                    <div className="field">
                        <label className="field-label" htmlFor="contact-outcome">
                            Desired outcome <span className="optional">(optional)</span>
                        </label>
                        <input id="contact-outcome" name="desired_outcome" type="text" maxLength={contactLimits.detail} />
                    </div>
                    <div className="field">
                        <label className="field-label" htmlFor="contact-tried">
                            What has already been considered or tried? <span className="optional">(optional)</span>
                        </label>
                        <textarea id="contact-tried" name="already_tried" maxLength={contactLimits.detail} />
                    </div>
                    <div className="form-row">
                        <div className="field">
                            <label className="field-label" htmlFor="contact-timeline">
                                Timeline <span className="optional">(optional)</span>
                            </label>
                            <input id="contact-timeline" name="timeline" type="text" maxLength={contactLimits.detail} />
                        </div>
                        <div className="field">
                            <label className="field-label" htmlFor="contact-region">
                                Region <span className="optional">(optional)</span>
                            </label>
                            <div className="select-wrap">
                                <select id="contact-region" name="region" defaultValue="">
                                    <option value="">Choose a region</option>
                                    {contactRegions.map((region) => (
                                        <option key={region} value={region}>
                                            {region}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </details>

            <div className="hp-field" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="form-actions">
                <button className="btn btn-primary" type="submit" disabled={status.type === "loading"}>
                    Send message
                </button>
                <p className="form-privacy">
                    Your details are used only to reply to you. See the{" "}
                    <Link className="inline-link" href="/privacy">
                        privacy policy
                    </Link>
                    .
                </p>
            </div>

            <p className={`form-status${statusClass}`} role="status" aria-live="polite">
                {status.message}
            </p>
        </form>
    );
}
