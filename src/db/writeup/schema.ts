import { pgTable, uuid, text, jsonb, timestamp, boolean, integer, real } from "drizzle-orm/pg-core";


export const rawWriteup = pgTable("raw_writeups", {
    id: uuid("id").primaryKey().defaultRandom(),
    url: text("url").notNull().unique(),
    title: text("title"),
    subtitle: text("subtitle"),
    pub_date: text("pub_date"),
    cover_image: text("cover_image"),
    content_block: jsonb("content_block").notNull().default([]),
    source: text("source").notNull().default("infosecwriteups"),
    scraped_at: timestamp("scraped_at", { withTimezone: true }),
    is_scraped: boolean("is_scraped").notNull().default(false),
    attempt_count: integer("attempt_count").notNull().default(0),
    last_error: text("last_error"),
    created_at: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    is_scored: boolean("is_scored").notNull().default(false),
    score: real("score"),
    reasoning: text("reasoning"),
    scored_at: timestamp("scored_at", { withTimezone: true }),
});


export const writeup = pgTable("writeups", {
    id: uuid("id").primaryKey().defaultRandom(),
    raw_writeup_id: uuid("raw_writeup_id").notNull().references(() => rawWriteup.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    subtitle: text("subtitle"),
    url: text("url").notNull().unique(),
    cover_image: text("cover_image"),
    pub_date: text("pub_date"),
    content_block: jsonb("content_block").notNull().default([]),
    score: real("score").notNull(),
    reasoning: text("reasoning"),
    scored_at: timestamp("scored_at", { withTimezone: true }).notNull().defaultNow(),
    is_read: boolean("is_read").notNull().default(false),
    is_favorite: boolean("is_favorite").notNull().default(false),
    is_not_interested: boolean("is_not_interested").notNull().default(false),
    user_notes: text("user_notes"),
});


export type WriteupType = typeof writeup.$inferSelect;