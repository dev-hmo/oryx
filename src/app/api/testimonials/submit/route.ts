import { NextResponse } from "next/server";
import { PublicTestimonialSchema } from "@/lib/schemas";
import dbConnect from "@/lib/db";
import Testimonial from "@/lib/models/Testimonial";
import { sendReviewToTelegram } from "@/lib/telegram";

export const runtime = "nodejs";

export async function POST(request: Request) {
    try {
        const parsed = PublicTestimonialSchema.safeParse(await request.json());
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid review" }, { status: 422 });
        }
        if (parsed.data.website) return NextResponse.json({ success: true }, { status: 201 });

        await dbConnect();
        const review = await Testimonial.create({
            quote: parsed.data.quote,
            name: parsed.data.name,
            title: parsed.data.title,
            status: "pending",
        });

        try {
            await sendReviewToTelegram(review);
        } catch (error) {
            console.error("Telegram review notification failed:", error);
        }

        return NextResponse.json({ success: true }, { status: 201 });
    } catch {
        return NextResponse.json({ error: "Could not submit review" }, { status: 500 });
    }
}
