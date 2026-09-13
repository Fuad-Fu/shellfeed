import { db } from "@/db";
import { articles, type Article } from "@/db/news/schema";
import { shuffleArray } from "@/lib/utils";
import { desc, ilike, or, eq, count, and, sql, gte } from "drizzle-orm";
import { unstable_cache } from "next/cache";

export type ArticleCardType = Pick<
    Article,
    "id" | "title" | "url" | "image_url" | "description" | "date" | "score"
>;

export const getRandomTopFeeds = unstable_cache(
    async (): Promise<ArticleCardType[]> => {
        try {
            const pool = await db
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
                .where(gte(articles.score, 9.0))
                .orderBy(desc(articles.score), desc(articles.scored_at))
                .limit(10);

            return shuffleArray(pool).slice(0, 3);
        } catch (error) {
            console.error("Database Error:", error);
            return [];
        }
    },
    ["random-top-news"],
    { revalidate: 300, tags: ["articles"] }
);

export const getTopFeeds = unstable_cache(
    async (limit: number = 3, offset: number = 0): Promise<ArticleCardType[]> => {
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
                .orderBy(desc(articles.score), desc(articles.scored_at))
                .limit(limit)
                .offset(offset); // <-- ENSURE THIS IS HERE
        } catch (error) {
            console.error("Database Error:", error);
            return [];
        }
    },
    ["top-news"],
    { revalidate: 300, tags: ["articles"] }
);

export const searchArticles = unstable_cache(
    async (query: string, limit: number = 50, offset: number = 0): Promise<ArticleCardType[]> => {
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
                .orderBy(desc(articles.score), desc(articles.scored_at))
                .limit(limit)
                .offset(offset); // <-- ENSURE THIS IS HERE
        } catch (error) {
            console.error("Database Error:", error);
            return [];
        }
    },
    ["search-articles"],
    { revalidate: 300, tags: ["articles"] }
);

export async function getArticleById(id: string) {
    try {
        return await db.query.articles.findFirst({
            where: eq(articles.id, id),
        });
    } catch (error) {
        console.error("Database Error:", error);
        return null;
    }
}

export const getNewsCount = unstable_cache(
    async (): Promise<number> => {
        try {
            const result = await db.select({ value: count() }).from(articles);
            return result[0]?.value ?? 0;
        } catch (error) {
            console.error("Database Error (News Count):", error);
            return 0;
        }
    },
    ["news-count"],
    { revalidate: 300, tags: ["news"] }
);

export const getFilteredFeeds = unstable_cache(
    async (query?: string, tag?: string, limit: number = 3, offset: number = 0): Promise<ArticleCardType[]> => {
        try {
            const conditions = [];

            if (query) {
                conditions.push(
                    or(
                        ilike(articles.title, `%${query}%`),
                        ilike(articles.description, `%${query}%`)
                    )
                );
            }

            if (tag) {
                conditions.push(sql`${articles.tags} @> ${JSON.stringify([tag])}::jsonb`);
            }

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
                .where(conditions.length > 0 ? and(...conditions) : undefined)
                .orderBy(desc(articles.score), desc(articles.scored_at))
                .limit(limit)
                .offset(offset); // <-- ENSURE THIS IS HERE
        } catch (error) {
            console.error("Database Error (getFilteredFeeds):", error);
            return [];
        }
    },
    ["filtered-feeds"],
    { revalidate: 300, tags: ["articles"] }
);

export async function getNewsFeed(query?: string, tag?: string, limit: number = 3, offset: number = 0): Promise<ArticleCardType[]> {
    if (query || tag) {
        return await getFilteredFeeds(query, tag, limit, offset);
    }
    return await getTopFeeds(limit, offset);
}