import { db } from "@/db";
import { articles, type Article } from "@/db/schema";
import { desc, ilike, or, eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { count } from "drizzle-orm";

export type ArticleCardType = Pick<
    Article,
    "id" | "title" | "url" | "image_url" | "description" | "date" | "score"
>;


export type CategoryCounts = {
    cves: number;
    writeups: number;
    news: number;
    videos: number;
};


export const getTopFeeds = unstable_cache(
    async (): Promise<ArticleCardType[]> => {
        try {
            return await db
                .select({
                    id: articles.id,
                    title: articles.title,
                    url: articles.url,
                    image_url: articles.image_url,
                    description: articles.description,
                    date: articles.date,
                    score: articles.score,
                })
                .from(articles)
                .orderBy(desc(articles.score))
                .limit(6);
        } catch (error) {
            console.error("Database Error:", error);
            return [];
        }
    },
    ["top-feeds"],
    { revalidate: 300, tags: ["articles"] }
);

export const searchArticles = unstable_cache(
    async (query: string, limit: number = 50): Promise<ArticleCardType[]> => {
        try {
            return await db
                .select({
                    id: articles.id,
                    title: articles.title,
                    url: articles.url,
                    image_url: articles.image_url,
                    description: articles.description,
                    date: articles.date,
                    score: articles.score,
                })
                .from(articles)
                .where(
                    or(
                        ilike(articles.title, `%${query}%`),
                        ilike(articles.description, `%${query}%`)
                    )
                )
                .orderBy(desc(articles.score))
                .limit(limit);
        } catch (error) {
            console.error("Database Error:", error);
            return [];
        }
    },
    ["search-articles"],
    { revalidate: 300, tags: ["articles"] }
);


export async function getArticleById(id: number) {
    try {
        return await db.query.articles.findFirst({
            where: eq(articles.id, id),
        });
    } catch (error) {
        console.error("Database Error:", error);
        return null;
    }
}

export const getCategoryCounts = unstable_cache(
    async (): Promise<CategoryCounts> => {
        try {
            // Only the 'articles' (news) table exists right now
            const result = await db.select({ value: count() }).from(articles);
            const newsCount = result[0]?.value ?? 0;

            return {
                news: newsCount,
                cves: 0,       // Table not built yet
                writeups: 0,   // Table not built yet
                videos: 0,     // Table not built yet
            };
        } catch (error) {
            console.error("Database Error (Counts):", error);
            return { news: 0, cves: 0, writeups: 0, videos: 0 };
        }
    },
    ["category-counts"],
    { revalidate: 300, tags: ["articles"] }
);



export const getArticlesByCategory = unstable_cache(
    async (slug: string, searchQuery: string | undefined): Promise<ArticleCardType[]> => {
        if (slug !== "news") return [];

        try {
            // 1. Build the base query
            const baseQuery = db
                .select({
                    id: articles.id,
                    title: articles.title,
                    url: articles.url,
                    image_url: articles.image_url,
                    description: articles.description,
                    date: articles.date,
                    score: articles.score,
                })
                .from(articles)
                .orderBy(desc(articles.score))

            // 2. Conditionally apply the search filter
            if (searchQuery) {
                return await baseQuery.where(
                    or(
                        ilike(articles.title, `%${searchQuery}%`),
                        ilike(articles.description, `%${searchQuery}%`)
                    )
                );
            }

            // 3. Execute the default query
            return await baseQuery;
        } catch (error) {
            console.error("Database Error:", error);
            return [];
        }
    },
    // Cache key parts (Next.js also automatically appends the function arguments)
    ["articles-by-category"],
    // Revalidate every 5 minutes, and allow manual purging with the "articles" tag
    { revalidate: 300, tags: ["articles"] }
);