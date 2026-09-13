import { db } from "@/db";
import { writeup, type WriteupType } from "./schema";
import { desc, ilike, or, eq, count, and, arrayContains, gte } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { shuffleArray } from "@/lib/utils";

export type WriteupCardType = Pick<
    WriteupType,
    "id" | "title" | "url" | "cover_image" | "subtitle" | "pub_date" | "score"
>;

export const getRandomTopWriteup = unstable_cache(
    async (): Promise<WriteupCardType[]> => {
        try {
            const pool = await db
                .select({
                    id: writeup.id,
                    title: writeup.title,
                    url: writeup.url,
                    cover_image: writeup.cover_image,
                    subtitle: writeup.subtitle,
                    pub_date: writeup.pub_date,
                    score: writeup.score,
                })
                .from(writeup)
                .where(gte(writeup.score, 8.5)) 
                .orderBy(desc(writeup.score), desc(writeup.scored_at))
                .limit(10);
            
            return shuffleArray(pool).slice(0, 3);

        } catch (error) {
            console.error("Database Error (getTopWriteup):", error);
            return [];
        }
    },
    ["random-top-writeup"],
    { revalidate: 300, tags: ["writeup"] }
);

export const getTopWriteup = unstable_cache(
    async (limit: number = 6, offset: number = 0): Promise<WriteupCardType[]> => {
        try {
            return await db
                .select({
                    id: writeup.id,
                    title: writeup.title,
                    url: writeup.url,
                    cover_image: writeup.cover_image,
                    subtitle: writeup.subtitle,
                    pub_date: writeup.pub_date,
                    score: writeup.score,
                })
                .from(writeup)
                // Added tie-breaker for stable pagination
                .orderBy(desc(writeup.score), desc(writeup.scored_at))
                .limit(limit)
                .offset(offset); // <-- ADDED OFFSET
        } catch (error) {
            console.error("Database Error (getTopWriteup):", error);
            return [];
        }
    },
    ["top-writeup"],
    { revalidate: 300, tags: ["writeup"] }
);

export const searchWriteup = unstable_cache(
    async (query: string, limit: number = 50, offset: number = 0): Promise<WriteupCardType[]> => {
        try {
            return await db
                .select({
                    id: writeup.id,
                    title: writeup.title,
                    url: writeup.url,
                    cover_image: writeup.cover_image,
                    subtitle: writeup.subtitle,
                    pub_date: writeup.pub_date,
                    score: writeup.score,
                })
                .from(writeup)
                .where(
                    or(
                        ilike(writeup.title, `%${query}%`),
                        ilike(writeup.subtitle, `%${query}%`)
                    )
                )
                // Added tie-breaker for stable pagination
                .orderBy(desc(writeup.score), desc(writeup.scored_at))
                .limit(limit)
                .offset(offset); // <-- ADDED OFFSET
        } catch (error) {
            console.error("Database Error (searchWriteup):", error);
            return [];
        }
    },
    ["search-writeup"],
    { revalidate: 300, tags: ["writeup"] }
);

export async function getWriteupById(id: string) {
    try {
        const result = await db
            .select()
            .from(writeup)
            .where(eq(writeup.id, id))
            .limit(1);
        return result[0] || null;
    } catch (error) {
        console.error("Database Error (getWriteupById):", error);
        return null;
    }
}

export const getWriteupCount = unstable_cache(
    async (): Promise<number> => {
        try {
            const result = await db.select({ value: count() }).from(writeup);
            return result[0]?.value ?? 0;
        } catch (error) {
            console.error("Database Error (Writeup Count):", error);
            return 0;
        }
    },
    ["writeup-count"],
    { revalidate: 300, tags: ["writeup"] }
);

export const getFilteredWriteup = unstable_cache(
    async (query?: string, tag?: string, limit: number = 6, offset: number = 0): Promise<WriteupCardType[]> => {
        try {
            const conditions = [];

            if (query) {
                conditions.push(
                    or(
                        ilike(writeup.title, `%${query}%`),
                        ilike(writeup.subtitle, `%${query}%`)
                    )
                );
            }

            if (tag) {
                conditions.push(arrayContains(writeup.tags, [tag]));
            }

            return await db
                .select({
                    id: writeup.id,
                    title: writeup.title,
                    url: writeup.url,
                    cover_image: writeup.cover_image,
                    subtitle: writeup.subtitle,
                    pub_date: writeup.pub_date,
                    score: writeup.score,
                })
                .from(writeup)
                .where(conditions.length > 0 ? and(...conditions) : undefined)
                // Added tie-breaker for stable pagination
                .orderBy(desc(writeup.score), desc(writeup.scored_at))
                .limit(limit)
                .offset(offset); // <-- ADDED OFFSET
        } catch (error) {
            console.error("Database Error (getFilteredWriteup):", error);
            return [];
        }
    },
    ["filtered-writeup"],
    { revalidate: 300, tags: ["writeup"] }
);

// Router Function
export async function getWriteupFeed(query?: string, tag?: string, limit: number = 6, offset: number = 0): Promise<WriteupCardType[]> {
    if (query || tag) {
        return await getFilteredWriteup(query, tag, limit, offset);
    }
    return await getTopWriteup(limit, offset);
}