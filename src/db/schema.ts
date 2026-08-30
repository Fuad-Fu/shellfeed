import { pgTable, serial, text, real, boolean, timestamp, jsonb, integer } from "drizzle-orm/pg-core";


export const rawArticles = pgTable("raw_articles", {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    url: text("url").notNull().unique(),
    image_url: text("image_url"),
    description: text("description").notNull(),
    date: text("date"),
    tags: jsonb("tags").$type<string[]>().default([]),
    scraped_at: timestamp("scraped_at", { withTimezone: true }).defaultNow(),
    is_scored: boolean("is_scored").default(false),
    content_blocks: jsonb("content_blocks").default([]),
});


export const articles = pgTable("articles", {
    id: serial("id").primaryKey(),
    raw_article_id: integer("raw_article_id").references(() => rawArticles.id),
    title: text("title").notNull(),
    url: text("url").notNull().unique(),
    image_url: text("image_url"),
    description: text("description").notNull(),
    date: text("date"),
    tags: jsonb("tags").$type<string[]>().default([]),
    score: real("score").notNull(),
    reasoning: text("reasoning"),
    scraped_at: timestamp("scraped_at", { withTimezone: true }),
    scored_at: timestamp("scored_at", { withTimezone: true }).defaultNow(),

    // User interaction state
    is_read: boolean("is_read").default(false),
    is_favorite: boolean("is_favorite").default(false),
    is_not_interested: boolean("is_not_interested").default(false),
    user_notes: text("user_notes"),
    viewed_at: timestamp("viewed_at", { withTimezone: true }),

    // The scraped content for the Reader View
    content_blocks: jsonb("content_blocks").default([]),
});


export type Article = typeof articles.$inferSelect;