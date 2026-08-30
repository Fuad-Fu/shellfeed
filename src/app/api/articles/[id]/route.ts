import { NextRequest, NextResponse } from "next/server";
import { getArticleById } from "@/lib/queries";

// Ensure the API route is always dynamic and not cached at build time
export const dynamic = "force-dynamic";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> } // <-- params is a Promise
) {
    try {
        // 1. Await the params
        const { id } = await params;

        // 2. Parse the ID
        const articleId = parseInt(id);

        if (isNaN(articleId)) {
            return NextResponse.json({ error: "Invalid article ID" }, { status: 400 });
        }

        // 3. Fetch from database
        const article = await getArticleById(articleId);

        if (!article) {
            return NextResponse.json({ error: "Article not found" }, { status: 404 });
        }

        // 4. Return as JSON
        return NextResponse.json(article);
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}