export type TestimonialStatus = "pending" | "approved" | "rejected";
export type StoredTestimonial = {
    id: string;
    quote: string;
    name: string;
    title: string;
    status: TestimonialStatus;
};

// Public reviews start empty. Only reviews submitted by a real visitor and approved
// by an administrator are shown on the public site.
export const testimonialStore: StoredTestimonial[] = [];
