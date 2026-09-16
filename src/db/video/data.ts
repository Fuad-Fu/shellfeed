import { db } from "@/db";
import { videos, type Video } from "./schema";
import { desc, ilike, or, eq, ne, and, arrayContains, gte } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { shuffleArray } from "@/lib/utils";

export type VideoCardType = Pick<
    Video,
    "id" | "title" | "url" | "thumbnail_url" | "channel_title" | "published_at" | "score" | "duration_seconds"
>;

export const getRandomTopVideos = unstable_cache(
    async (): Promise<VideoCardType[]> => {
        const pool = await db
            .select({
                id: videos.id, title: videos.title, url: videos.url,
                thumbnail_url: videos.thumbnail_url, channel_title: videos.channel_title,
                published_at: videos.published_at, duration_seconds: videos.duration_seconds, score: videos.score,
            })
            .from(videos)
            .where(gte(videos.score, 8))
            .orderBy(desc(videos.score), desc(videos.scored_at)) 
            .limit(10);
            
        return shuffleArray(pool).slice(0, 3);
    },
    ["random-top-videos"], { revalidate: 300, tags: ["videos"] }
);

export const getTopVideos = unstable_cache(
    async (limit: number = 6, offset: number = 0): Promise<VideoCardType[]> => {
        return await db
            .select({
                id: videos.id, title: videos.title, url: videos.url,
                thumbnail_url: videos.thumbnail_url, channel_title: videos.channel_title,
                published_at: videos.published_at, duration_seconds: videos.duration_seconds, score: videos.score,
            })
            .from(videos)
            .orderBy(desc(videos.score), desc(videos.scored_at)) 
            .limit(limit)
            .offset(offset);
    },
    ["top-videos"], { revalidate: 300, tags: ["videos"] }
);

export const searchVideos = unstable_cache(
    async (query: string, limit: number = 50, offset: number = 0): Promise<VideoCardType[]> => {
        return await db
            .select({
                id: videos.id, title: videos.title, url: videos.url,
                thumbnail_url: videos.thumbnail_url, channel_title: videos.channel_title,
                published_at: videos.published_at, duration_seconds: videos.duration_seconds, score: videos.score,
            })
            .from(videos)
            .where(or(ilike(videos.title, `%${query}%`), ilike(videos.description, `%${query}%`)))
            .orderBy(desc(videos.score), desc(videos.scored_at)) 
            .limit(limit)
            .offset(offset);
    },
    ["search-videos"], { revalidate: 300, tags: ["videos"] }
);

export async function getVideoById(id: string) {
    const result = await db.select().from(videos).where(eq(videos.id, id)).limit(1); 
    return result[0] || null;
}

export const getFilteredVideos = unstable_cache(
    async (query?: string, tag?: string, limit: number = 6, offset: number = 0): Promise<VideoCardType[]> => {
        const conditions = [];
        if (query) { conditions.push(or(ilike(videos.title, `%${query}%`), ilike(videos.description, `%${query}%`))); }
        if (tag) { conditions.push(arrayContains(videos.tags, [tag])); }

        return await db
            .select({
                id: videos.id, title: videos.title, url: videos.url,
                thumbnail_url: videos.thumbnail_url, channel_title: videos.channel_title,
                published_at: videos.published_at, duration_seconds: videos.duration_seconds, score: videos.score,
            })
            .from(videos)
            .where(conditions.length > 0 ? and(...conditions) : undefined)
            .orderBy(desc(videos.score), desc(videos.scored_at)) 
            .limit(limit)
            .offset(offset);
    },
    ["filtered-videos"], { revalidate: 300, tags: ["videos"] }
);

export async function getVideosFeed(query?: string, tag?: string, limit: number = 6, offset: number = 0): Promise<VideoCardType[]> {
    if (query || tag) { return await getFilteredVideos(query, tag, limit, offset); }
    return await getTopVideos(limit, offset);
}

export async function getOtherVideos(currentId: string, limit: number = 10): Promise<VideoCardType[]> {
    return await db
        .select({
            id: videos.id, title: videos.title, url: videos.url,
            thumbnail_url: videos.thumbnail_url, channel_title: videos.channel_title,
            published_at: videos.published_at, duration_seconds: videos.duration_seconds, score: videos.score,
        })
        .from(videos)
        .where(ne(videos.id, currentId))
        .orderBy(desc(videos.score), desc(videos.scored_at))
        .limit(limit);
}