"use server";

import { db } from "@/db";
import { articles } from "@/db/news/schema";
import { writeup } from "@/db/writeup/schema";
import { videos } from "@/db/video/schema";
import { inArray } from "drizzle-orm";
import { FeedItem } from "@/lib/types";

interface FavoriteItem {
    id: string;
    type: "news" | "writeup" | "video";
}

export async function getSavedItems(items: FavoriteItem[]): Promise<FeedItem[]> {
    if (items.length === 0) return [];

    const newsIds = items.filter(i => i.type === "news").map(i => i.id);
    const writeupIds = items.filter(i => i.type === "writeup").map(i => i.id);
    const videoIds = items.filter(i => i.type === "video").map(i => i.id);

    // Fetch only the required tables
    const [newsData, writeupData, videoData] = await Promise.all([
        newsIds.length ? db.select().from(articles).where(inArray(articles.id, newsIds)) : [],
        writeupIds.length ? db.select().from(writeup).where(inArray(writeup.id, writeupIds)) : [],
        videoIds.length ? db.select().from(videos).where(inArray(videos.id, videoIds)) : [],
    ]);

    // Map to unified FeedItem type, ensuring NO Date objects are returned
    const unifiedData: FeedItem[] = [
        ...newsData.map(item => ({
            id: item.id,
            type: "news" as const,
            title: item.title,
            url: item.url,
            image: item.image_url,
            date: item.date,
            score: item.score,
            description: item.description,
        })),
        ...writeupData.map(item => ({
            id: item.id,
            type: "writeup" as const,
            title: item.title,
            url: item.url,
            image: item.cover_image,
            date: item.pub_date,
            score: item.score,
            subtitle: item.subtitle,
        })),
        ...videoData.map(item => ({
            id: item.id,
            type: "video" as const,
            title: item.title,
            url: item.url,
            image: item.thumbnail_url,
            date: item.published_at ? new Date(item.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : null,
            score: item.score,
            channel_title: item.channel_title,
            published_at: item.published_at ? item.published_at.toISOString() : null, // Convert Date to ISO string!
            duration_seconds: item.duration_seconds,
        })),
    ];

    // Sort by score descending
    return unifiedData.sort((a, b) => b.score - a.score);
}