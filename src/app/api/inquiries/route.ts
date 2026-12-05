import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { InquirySchema } from "@/lib/schemas";
import { getAdminFromRequest } from "@/lib/admin-auth";
import dbConnect from "@/lib/db";
import Inquiry from "@/lib/models/Inquiry";

export const runtime = "nodejs";

// ── Lightweight in-memory rate limiting (per IP / per instance) ──────────────
const submissions = new Map<string, { count: number; windowStart: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function getClientIp(request: Request) {
    return (
        request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
        request.headers.get("x-real-ip") ||
        "unknown"
    );
}

function checkRateLimit(key: string) {
    const now = Date.now();
    const record = submissions.get(key);

    if (!record || now - record.windowStart > WINDOW_MS) {
        submissions.set(key, { count: 1, windowStart: now });
        return { allowed: true, retryAfter: 0 };
    }

    if (record.count >= MAX_PER_WINDOW) {
        return {
            allowed: false,
            retryAfter: Math.ceil((WINDOW_MS - (now - record.windowStart)) / 1000),
        };
    }

    record.count += 1;
    return { allowed: true, retryAfter: 0 };
}

export async function POST(request: Request) {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip);

    if (!limit.allowed) {
        return NextResponse.json(
            { error: "Too many submissions. Please try again later." },
            {
                status: 429,
                headers: { "Retry-After": String(limit.retryAfter) },
            }
        );
    }

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const parsed = InquirySchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            {
                error: parsed.error.issues[0]?.message ?? "Invalid input.",
                fields: parsed.error.flatten().fieldErrors,
            },
            { status: 422 }
        );
    }

    // Honeypot: silently accept without writing so bots do not learn the rule.
    if (parsed.data.website) {
        return NextResponse.json({ ok: true }, { status: 201 });
    }

    const ipHash = createHash("sha256")
        .update(`${ip}:${process.env.JWT_SECRET ?? "oryx"}`)
        .digest("hex")
        .slice(0, 32);

    try {
        await dbConnect();

        const inquiry = await Inquiry.create({
            name: parsed.data.name,
            phone: parsed.data.phone,
            email: parsed.data.email || undefined,
            course: parsed.data.course || undefined,
            preferredContact: parsed.data.preferredContact,
            message: parsed.data.message || undefined,
            locale: parsed.data.locale,
            sourcePath: parsed.data.sourcePath,
            status: "new",
            ipHash,
            userAgent: request.headers.get("user-agent")?.slice(0, 300),
        });

        return NextResponse.json(
            { ok: true, id: inquiry._id.toString() },
            { status: 201 }
        );
    } catch (error) {
        console.error("Inquiry submission failed:", error);
        return NextResponse.json(
            {
                error:
                    "We could not save your message right now. Please call or use Viber/WhatsApp.",
            },
            { status: 503 }
        );
    }
}

export async function GET(request: Request) {
    const admin = await getAdminFromRequest(request);
    if (!admin) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        await dbConnect();
        const inquiries = await Inquiry.find({}).sort({ createdAt: -1 }).limit(500).lean();
        return NextResponse.json(inquiries);
    } catch (error) {
        console.error("Failed to load inquiries:", error);
        return NextResponse.json({ error: "Failed to load inquiries" }, { status: 500 });
    }
}
