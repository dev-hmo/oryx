import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Testimonial from "@/lib/models/Testimonial";

export const runtime = "nodejs";

export async function GET() {
    try {
        await dbConnect();
        const testimonials = await Testimonial.find({ status: "approved" }).sort({ createdAt: -1 }).lean();
        return NextResponse.json(testimonials.map(({ _id, quote, name, title }) => ({ id: _id.toString(), quote, name, title })));
    } catch {
        return NextResponse.json({ error: "Could not load reviews" }, { status: 503 });
    }
}
