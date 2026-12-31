import { z } from "zod";

// ── Course ────────────────────────────────────────────────────────────────────
export const CourseSchema = z.object({
    id: z.string().min(1, "ID is required"),
    title: z.string().min(1, "Title is required").max(100),
    subtitle: z.string().max(120),
    description: z.string().min(10, "Description too short"),
    highlights: z.array(z.string()).min(1, "Add at least one highlight"),
    duration: z.string().min(1),
    fee: z.string().min(1),
    schedule: z.string().min(1),
    time: z.string().min(1),
    startDate: z.string().min(1),
    batch: z.string().min(1),
    icon: z.string().min(1),
    category: z.enum(["hospitality", "culinary", "maritime", "operations"]),
});
export type CourseInput = z.infer<typeof CourseSchema>;

// ── Instructor ────────────────────────────────────────────────────────────────
export const InstructorSchema = z.object({
    id: z.string().min(1),
    name: z.string().min(1).max(80),
    role: z.string().min(1).max(80),
    experience: z.string().min(1),
    bio: z.string().min(10),
    image: z.string().url("Must be a valid URL"),
    expertise: z.array(z.string()).min(1),
});

// ── Blog ──────────────────────────────────────────────────────────────────────
export const BlogSchema = z.object({
    id: z.string().min(1),
    title: z.string().min(1).max(150),
    category: z.enum(["News", "Event", "Success Story", "Guide"]),
    date: z.string().min(1),
    excerpt: z.string().min(10).max(500),
    image: z.string().url(),
    readTime: z.string().min(1),
});

// ── Testimonial ───────────────────────────────────────────────────────────────
export const TestimonialSchema = z.object({
    id: z.string().min(1),
    quote: z.string().min(10).max(500),
    name: z.string().min(1).max(80),
    title: z.string().min(1).max(100),
    status: z.enum(["pending", "approved", "rejected"]).optional(),
});

export const PublicTestimonialSchema = z.object({
    quote: z.string().trim().min(10, "Please write at least 10 characters.").max(500),
    name: z.string().trim().min(2, "Please enter your name.").max(80),
    title: z.string().trim().min(2, "Please enter your course or role.").max(100),
    website: z.string().max(0).optional(),
});

// ── Settings / Contact Info ───────────────────────────────────────────────────
export const SettingsSchema = z.object({
    phones: z.array(z.string().min(1)).min(1),
    viber: z.string().min(1),
    whatsapp: z.string().min(1),
    addresses: z.array(z.string().min(1)).min(1),
});
export type SettingsInput = z.infer<typeof SettingsSchema>;

// ── Public inquiry ────────────────────────────────────────────────────────────
export const INQUIRY_STATUSES = ["new", "contacted", "closed"] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export const PREFERRED_CONTACTS = ["phone", "viber", "whatsapp", "email"] as const;
export type PreferredContact = (typeof PREFERRED_CONTACTS)[number];

export const InquirySchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Please enter your name.")
        .max(80, "Name is too long."),
    phone: z
        .string()
        .trim()
        .min(7, "Please enter a valid phone number.")
        .max(30, "Phone number is too long.")
        .regex(/^[0-9+\-()\s]+$/, "Please enter a valid phone number."),
    email: z
        .union([z.string().trim().email("Please enter a valid email address."), z.literal("")])
        .optional(),
    course: z.string().trim().max(120).optional(),
    preferredContact: z.enum(PREFERRED_CONTACTS),
    message: z.string().trim().max(1500, "Message is too long.").optional(),
    locale: z.enum(["en", "my"]).optional(),
    sourcePath: z.string().trim().max(200).optional(),
    /** Honeypot — real visitors leave this empty; filled submissions are silently accepted without being saved. */
    website: z.string().max(200).optional(),
});
export type InquiryInput = z.infer<typeof InquirySchema>;

export const InquiryStatusSchema = z.object({
    status: z.enum(INQUIRY_STATUSES),
});


