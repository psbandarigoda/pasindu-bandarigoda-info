import { NextResponse } from "next/server";
import { isAdminConfigured, isAuthenticated, setSessionCookie, verifyAdminCredentials } from "@/lib/auth";

export const runtime = "nodejs";

const FAILED_LOGIN_DELAY_MS = 600;

export async function POST(request: Request) {
    if (!isAdminConfigured()) {
        return NextResponse.json(
            { error: "Admin access is not configured. Set ADMIN_USERNAME, ADMIN_PASSWORD and AUTH_SECRET." },
            { status: 503 },
        );
    }

    try {
        const body = await request.json();
        const username = String(body.username ?? "").trim();
        const password = String(body.password ?? "");

        if (!verifyAdminCredentials(username, password)) {
            await new Promise((resolve) => setTimeout(resolve, FAILED_LOGIN_DELAY_MS));
            return NextResponse.json({ error: "Invalid username or password" }, { status: 401 });
        }

        await setSessionCookie();
        return NextResponse.json({ ok: true });
    } catch (error) {
        console.error("Admin login error:", error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}

export async function GET() {
    const authed = await isAuthenticated();
    return NextResponse.json({ authenticated: authed });
}
