import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Testimonial from "@/lib/models/Testimonial";
import { answerTelegramCallback, editTelegramMessage, sendTelegramMessage } from "@/lib/telegram";

export const runtime = "nodejs";

export async function POST(request: Request) {
    const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
    if (!webhookSecret || request.headers.get("x-telegram-bot-api-secret-token") !== webhookSecret) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const update = await request.json();
    const message = update.message;
    const allowedChatId = process.env.TELEGRAM_REVIEW_CHAT_ID;

    if (message?.text?.trim().toLowerCase() === "/reviews") {
        if (String(message.chat?.id) !== String(allowedChatId)) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        await dbConnect();
        await sendReviewList();
        return NextResponse.json({ ok: true });
    }

    const callback = update.callback_query;
    if (!callback?.data?.startsWith("review:")) return NextResponse.json({ ok: true });

    const [, action, id] = callback.data.split(":");
    if (!id || !["approve", "reject", "delete"].includes(action) || String(callback.message?.chat?.id) !== String(allowedChatId)) {
        await answerTelegramCallback(callback.id, "This review action is not authorized.");
        return NextResponse.json({ error: "Unauthorized action" }, { status: 403 });
    }

    await dbConnect();

    if (action === "delete") {
        const deleted = await Testimonial.findByIdAndDelete(id).lean();
        await answerTelegramCallback(callback.id, deleted ? "Review deleted." : "Review not found.");
        if (callback.message?.message_id) {
            await editTelegramMessage(
                callback.message.chat.id,
                callback.message.message_id,
                deleted
                    ? `<b>🗑 Review deleted</b>\n\n<b>Name:</b> ${escapeHtml(deleted.name)}\n<b>Review ID:</b> <code>${id}</code>`
                    : "<b>Review not found</b>"
            );
        }
        return NextResponse.json({ ok: true });
    }

    const review = await Testimonial.findById(id).lean();

    if (!review) {
        await answerTelegramCallback(callback.id, "Review not found.");
        return NextResponse.json({ error: "Review not found" }, { status: 404 });
    }

    if (review.status !== "pending") {
        await answerTelegramCallback(callback.id, `Review is already ${review.status}.`);
        return NextResponse.json({ ok: true });
    }

    const status = action === "approve" ? "approved" : "rejected";
    await Testimonial.findByIdAndUpdate(id, { status });

    const statusText = action === "approve" ? "✅ APPROVED" : "❌ REJECTED";
    await answerTelegramCallback(callback.id, `Review ${status}.`);
    if (callback.message?.message_id) {
        await editTelegramMessage(
            callback.message.chat.id,
            callback.message.message_id,
            `<b>${statusText}</b>\n\n<b>Name:</b> ${escapeHtml(review.name)}\n<b>Course / role:</b> ${escapeHtml(review.title)}\n<b>Review:</b> ${escapeHtml(review.quote)}`
        );
    }

    try {
        await sendTelegramMessage(
            action === "approve"
                ? `✅ <b>Review approved and published</b>\n\n<b>Name:</b> ${escapeHtml(review.name)}\n<b>Review ID:</b> <code>${id}</code>`
                : `❌ <b>Review rejected</b>\n\n<b>Name:</b> ${escapeHtml(review.name)}\n<b>Review ID:</b> <code>${id}</code>`
        );
    } catch (error) {
        console.error("Telegram status message failed:", error);
    }

    return NextResponse.json({ ok: true });
}

async function sendReviewList() {
    const reviews = await Testimonial.find().sort({ createdAt: -1 }).limit(50).lean();

    if (reviews.length === 0) {
        await sendTelegramMessage("<b>📋 Reviews</b>\n\nNo reviews found.");
        return;
    }

    for (const review of reviews) {
        await sendTelegramMessage(
            `<b>${statusIcon(review.status)} ${review.status.toUpperCase()}</b>\n\n<b>Name:</b> ${escapeHtml(review.name)}\n<b>Course / role:</b> ${escapeHtml(review.title)}\n<b>Review:</b> ${escapeHtml(review.quote)}\n<b>Created:</b> ${review.createdAt.toISOString()}\n<b>Review ID:</b> <code>${review._id.toString()}</code>`,
            { inline_keyboard: [[{ text: "🗑 Delete", callback_data: `review:delete:${review._id.toString()}` }]] }
        );
    }
}

function statusIcon(status: string) {
    if (status === "approved") return "✅";
    if (status === "rejected") return "❌";
    return "⏳";
}

function escapeHtml(value: string) {
    return value.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
    })[character] ?? character);
}
