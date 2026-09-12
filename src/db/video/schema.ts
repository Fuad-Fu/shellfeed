import { pgTable, uuid, text, timestamp, integer, bigint, real, boolean } from "drizzle-orm/pg-core";

export const rawVideos = pgTable("raw_videos", {
    id: uuid("id").primaryKey().defaultRandom(),
    video_id: text("video_id").notNull().unique(),
    title: text("title"),
    tags: text("tags").array().notNull().default([]), // <-- ADDED
});

export const videos = pgTable("videos", {
    id: uuid("id").primaryKey().defaultRandom(),
    raw_video_id: uuid("raw_video_id").notNull().references(() => rawVideos.id, { onDelete: "cascade" }),
    video_id: text("video_id").notNull(),
    title: text("title").notNull(),
    description: text("description"),
    channel_title: text("channel_title"),
    published_at: timestamp("published_at", { withTimezone: true }),
    duration_seconds: integer("duration_seconds"),
    view_count: bigint("view_count", { mode: "number" }),
    thumbnail_url: text("thumbnail_url"),
    url: text("url").notNull().unique(),
    score: real("score").notNull(),
    reasoning: text("reasoning"),
    scored_at: timestamp("scored_at", { withTimezone: true }).defaultNow().notNull(),
    is_watched: boolean("is_watched").default(false).notNull(),
    is_favorite: boolean("is_favorite").default(false).notNull(),
    tags: text("tags").array().notNull().default([]), // <-- ADDED
});

export type Video = typeof videos.$inferSelect;