import { NextResponse } from "next/server";
import { InquiryStatusSchema } from "@/lib/schemas";
import { getAdminFromRequest } from "@/lib/admin-auth";
import dbConnect from "@/lib/db";
import Inquiry from "@/lib/models/Inquiry";

export const runtime = "nodejs";

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const admin = await getAdminFromRequest(request);
    if (!admin) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { id } = await params;
        const body = await request.json();
        const parsed = InquiryStatusSchema.safeParse(body);

        if (!parsed.success) {
            return NextResponse.json({ error: "Invalid status" }, { status: 422 });
        }

        await dbConnect();
        const updated = await Inquiry.findByIdAndUpdate(
            id,
            { status: parsed.data.status },
            { new: true }
        ).lean();

        if (!updated) {
            return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
        }

        return NextResponse.json(updated);
    } catch (error) {
        console.error("Failed to update inquiry:", error);
        return NextResponse.json({ error: "Failed to update inquiry" }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const admin = await getAdminFromRequest(request);
    if (!admin || admin.role !== "super_admin") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    try {
        const { id } = await params;
        await dbConnect();
        const deleted = await Inquiry.findByIdAndDelete(id);

        if (!deleted) {
            return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Failed to delete inquiry:", error);
        return NextResponse.json({ error: "Failed to delete inquiry" }, { status: 500 });
    }
}
