import mongoose, { Schema, Document, Model } from "mongoose";
import type { InquiryStatus, PreferredContact } from "@/lib/schemas";

export interface IInquiry extends Document {
    name: string;
    phone: string;
    email?: string;
    course?: string;
    preferredContact: PreferredContact;
    message?: string;
    locale?: "en" | "my";
    sourcePath?: string;
    status: InquiryStatus;
    ipHash?: string;
    userAgent?: string;
    createdAt: Date;
    updatedAt: Date;
}

const InquirySchema = new Schema<IInquiry>(
    {
        name: { type: String, required: true, trim: true, maxlength: 80 },
        phone: { type: String, required: true, trim: true, maxlength: 30 },
        email: { type: String, trim: true, maxlength: 160 },
        course: { type: String, trim: true, maxlength: 120 },
        preferredContact: {
            type: String,
            enum: ["phone", "viber", "whatsapp", "email"],
            required: true,
        },
        message: { type: String, trim: true, maxlength: 1500 },
        locale: { type: String, enum: ["en", "my"] },
        sourcePath: { type: String, trim: true, maxlength: 200 },
        status: {
            type: String,
            enum: ["new", "contacted", "closed"],
            default: "new",
            index: true,
        },
        ipHash: { type: String },
        userAgent: { type: String, maxlength: 300 },
    },
    { timestamps: true }
);

const Inquiry: Model<IInquiry> =
    mongoose.models.Inquiry || mongoose.model<IInquiry>("Inquiry", InquirySchema);

export default Inquiry;
