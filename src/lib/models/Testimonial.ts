import mongoose, { Document, Model, Schema } from "mongoose";

export type TestimonialStatus = "pending" | "approved" | "rejected";

export interface ITestimonial extends Document {
    quote: string;
    name: string;
    title: string;
    status: TestimonialStatus;
    createdAt: Date;
    updatedAt: Date;
}

const TestimonialSchema = new Schema<ITestimonial>(
    {
        quote: { type: String, required: true, trim: true, maxlength: 500 },
        name: { type: String, required: true, trim: true, maxlength: 80 },
        title: { type: String, required: true, trim: true, maxlength: 100 },
        status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending", index: true },
    },
    { timestamps: true }
);

const Testimonial: Model<ITestimonial> =
    mongoose.models.Testimonial || mongoose.model<ITestimonial>("Testimonial", TestimonialSchema);

export default Testimonial;
