import { NextResponse } from "next/server";
import { blogData } from "@/lib/api";
import { BlogSchema } from "@/lib/schemas";

type Blog = (typeof blogData)[number];

let blogs: Blog[] = [...blogData];

export async function GET() {
    return NextResponse.json(blogs);
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const parsed = BlogSchema.safeParse(body);

        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 422 });
        }

        const newBlog = { ...parsed.data } as Blog;
        blogs = [...blogs, newBlog];

        return NextResponse.json(newBlog, { status: 201 });
    } catch {
        return NextResponse.json({ error: "Failed to create blog post" }, { status: 500 });
    }
}
