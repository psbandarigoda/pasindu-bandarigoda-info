import { NextResponse } from "next/server";
import {
    EMAIL_PATTERN,
    MESSAGE_MIN_LENGTH,
    MIN_FILL_MS,
    contactLimits,
    isContactInterest,
} from "@/lib/contact";
import { createLead, insertLead } from "@/lib/db";
import { sendLeadNotification } from "@/lib/resend";
import type { LeadInput } from "@/lib/types";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 20_000;

type ParseResult = { ok: true; input: LeadInput } | { ok: false; reason: "invalid" | "automated" };

function field(data: Record<string, unknown>, key: string) {
    const value = data[key];
    return typeof value === "string" ? value.trim() : "";
}

function parseSubmission(body: unknown): ParseResult {
    if (!body || typeof body !== "object") {
        return { ok: false, reason: "invalid" };
    }

    const data = body as Record<string, unknown>;
    const elapsed = typeof data.elapsed_ms === "number" ? data.elapsed_ms : Number.NaN;

    if (field(data, "website") || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
        return { ok: false, reason: "automated" };
    }

    const name = field(data, "name");
    const email = field(data, "email");
    const interest = field(data, "interest");
    const message = field(data, "message");
    const organization = field(data, "organization");
    const role = field(data, "role");
    const region = field(data, "region");
    const affected = field(data, "affected");
    const desiredOutcome = field(data, "desired_outcome");
    const alreadyTried = field(data, "already_tried");
    const timeline = field(data, "timeline");

    const valid =
        name.length > 0 &&
        name.length <= contactLimits.name &&
        email.length <= contactLimits.email &&
        EMAIL_PATTERN.test(email) &&
        isContactInterest(interest) &&
        message.length >= MESSAGE_MIN_LENGTH &&
        message.length <= contactLimits.message &&
        organization.length <= contactLimits.organization &&
        role.length <= contactLimits.role &&
        region.length <= contactLimits.region &&
        [affected, desiredOutcome, alreadyTried, timeline].every((value) => value.length <= contactLimits.detail);

    if (!valid) {
        return { ok: false, reason: "invalid" };
    }

    const details = [
        role ? `Role: ${role}` : "",
        affected ? `Business or operational area affected: ${affected}` : "",
        desiredOutcome ? `Desired outcome: ${desiredOutcome}` : "",
        alreadyTried ? `Already considered or tried: ${alreadyTried}` : "",
        timeline ? `Timeline: ${timeline}` : "",
    ].filter(Boolean);

    return {
        ok: true,
        input: {
            name,
            email,
            organization: organization || null,
            region: region || "Not specified",
            inquiry_type: interest,
            message: [message, ...details].join("\n\n"),
            newsletter_opt_in: false,
            source: "website",
        },
    };
}

export async function POST(request: Request) {
    const declaredLength = Number(request.headers.get("content-length") ?? 0);
    if (declaredLength > MAX_BODY_BYTES) {
        return NextResponse.json({ error: "Request too large" }, { status: 413 });
    }

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const parsed = parseSubmission(body);

    if (!parsed.ok) {
        if (parsed.reason === "automated") {
            return NextResponse.json({ ok: true });
        }
        return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
    }

    try {
        let lead = createLead(parsed.input);
        let saved = false;

        try {
            lead = await insertLead(parsed.input);
            saved = true;
        } catch (storageError) {
            console.error("Lead storage failed:", storageError);
        }

        const emailResult = await sendLeadNotification(lead);
        const emailed = emailResult.ok === true;

        if (saved || emailed) {
            return NextResponse.json({ ok: true, id: lead.id, emailed, saved });
        }

        return NextResponse.json(
            { error: "Could not save inquiry or send notification. Check server configuration." },
            { status: 503 },
        );
    } catch (error) {
        console.error("Contact form error:", error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}
