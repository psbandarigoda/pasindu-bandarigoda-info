import { createHash, timingSafeEqual } from "crypto";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE_NAME = "admin_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days
const MIN_SECRET_LENGTH = 32;

type AdminConfig = {
    username: string;
    password: string;
    secret: Uint8Array;
};

/** Admin access is disabled unless all three values are set in the environment. */
function getAdminConfig(): AdminConfig | null {
    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;
    const secret = process.env.AUTH_SECRET;

    if (!username || !password || !secret || secret.length < MIN_SECRET_LENGTH) {
        return null;
    }

    return { username, password, secret: new TextEncoder().encode(secret) };
}

export function isAdminConfigured() {
    return getAdminConfig() !== null;
}

function safeEqual(a: string, b: string) {
    const left = createHash("sha256").update(a).digest();
    const right = createHash("sha256").update(b).digest();
    return timingSafeEqual(left, right);
}

export function verifyAdminCredentials(username: string, password: string) {
    const config = getAdminConfig();
    if (!config) {
        return false;
    }
    const usernameMatches = safeEqual(username, config.username);
    const passwordMatches = safeEqual(password, config.password);
    return usernameMatches && passwordMatches;
}

async function verifySessionToken(token: string) {
    const config = getAdminConfig();
    if (!config) {
        return false;
    }
    try {
        const { payload } = await jwtVerify(token, config.secret);
        return payload.username === config.username && payload.role === "admin";
    } catch {
        return false;
    }
}

export async function setSessionCookie() {
    const config = getAdminConfig();
    if (!config) {
        throw new Error("Admin access is not configured");
    }

    const token = await new SignJWT({ username: config.username, role: "admin" })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime(`${SESSION_MAX_AGE}s`)
        .sign(config.secret);

    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: SESSION_MAX_AGE,
    });
}

export async function clearSessionCookie() {
    const cookieStore = await cookies();
    cookieStore.delete(COOKIE_NAME);
}

export async function isAuthenticated() {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) {
        return false;
    }
    return verifySessionToken(token);
}

export { COOKIE_NAME };
