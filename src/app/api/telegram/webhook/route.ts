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
    const callback = update.callback_query;
    if (!callback?.data?.startsWith("review:")) return NextResponse.json({ ok: true });

    const [, action, id] = callback.data.split(":");
    const allowedChatId = process.env.TELEGRAM_REVIEW_CHAT_ID;
    if (!id || !["approve", "reject"].includes(action) || String(callback.message?.chat?.id) !== String(allowedChatId)) {
        await answerTelegramCallback(callback.id, "This review action is not authorized.");
        return NextResponse.json({ error: "Unauthorized action" }, { status: 403 });
    }

    await dbConnect();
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

function escapeHtml(value: string) {
    return value.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
    })[character] ?? character);
}
