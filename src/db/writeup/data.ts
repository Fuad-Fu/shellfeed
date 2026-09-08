import { db } from "@/db";
import { writeup, type WriteupType } from "./schema";
import { desc, ilike, or, eq, count } from "drizzle-orm";
import { unstable_cache } from "next/cache";

export type WriteupCardType = Pick<
    WriteupType,
    "id" | "title" | "url" | "cover_image" | "subtitle" | "pub_date" | "score"
>;

export const getTopWriteup = unstable_cache(
    async (limit: number = 3): Promise<WriteupCardType[]> => {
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
                .orderBy(desc(writeup.score))
                .limit(limit);
        } catch (error) {
            console.error("Database Error (getTopWriteup):", error);
            return [];
        }
    },
    ["top-writeup"],
    { revalidate: 300, tags: ["writeup"] }
);

export const searchWriteup = unstable_cache(
    async (query: string, limit: number = 50): Promise<WriteupCardType[]> => {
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
                .orderBy(desc(writeup.score))
                .limit(limit);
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


export async function getWriteupFeed(query?: string, limit: number = 50): Promise<WriteupCardType[]> {
    return query ? await searchWriteup(query, limit) : await getTopWriteup(limit);
}