import type { ITestimonial } from "@/lib/models/Testimonial";

const TELEGRAM_API = "https://api.telegram.org";

function getTelegramConfig() {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_REVIEW_CHAT_ID;
    if (!token || !chatId) throw new Error("Telegram review environment variables are missing");
    return { token, chatId };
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

export async function sendReviewToTelegram(review: ITestimonial) {
    const { token, chatId } = getTelegramConfig();
    const text = [
        "<b>📝 New ORYX student review</b>",
        "",
        `<b>Name:</b> ${escapeHtml(review.name)}`,
        `<b>Course / role:</b> ${escapeHtml(review.title)}`,
        `<b>Review:</b> ${escapeHtml(review.quote)}`,
        "",
        `<b>Status:</b> ${review.status.toUpperCase()}`,
        `<b>Review ID:</b> <code>${review._id.toString()}</code>`,
    ].join("\n");

    const response = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: "HTML",
            reply_markup: {
                inline_keyboard: [[
                    { text: "✅ Approve", callback_data: `review:approve:${review._id.toString()}` },
                    { text: "❌ Reject", callback_data: `review:reject:${review._id.toString()}` },
                ]],
            },
        }),
    });

    if (!response.ok) throw new Error(`Telegram notification failed: ${response.status}`);
}

export async function sendTelegramMessage(
    text: string,
    replyMarkup?: { inline_keyboard: Array<Array<{ text: string; callback_data: string }>> }
) {
    const { token, chatId } = getTelegramConfig();
    const response = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML", reply_markup: replyMarkup }),
    });

    if (!response.ok) throw new Error(`Telegram status message failed: ${response.status}`);
}

export async function answerTelegramCallback(callbackQueryId: string, text: string) {
    const { token } = getTelegramConfig();
    const response = await fetch(`${TELEGRAM_API}/bot${token}/answerCallbackQuery`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ callback_query_id: callbackQueryId, text, show_alert: false }),
    });
    if (!response.ok) {
        console.error(`Telegram callback response failed: ${response.status}`);
    }
}

export async function editTelegramMessage(chatId: string | number, messageId: number, text: string) {
    const { token } = getTelegramConfig();
    const response = await fetch(`${TELEGRAM_API}/bot${token}/editMessageText`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, message_id: messageId, text, parse_mode: "HTML" }),
    });
    if (!response.ok) {
        console.error(`Telegram message update failed: ${response.status}`);
    }
}
