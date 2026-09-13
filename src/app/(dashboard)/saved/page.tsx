"use client";

import { useEffect, useState, useRef } from "react";
import { useUserStateStore } from "@/stores/user-state-store";
import { getSavedItems } from "@/app/actions/saved";
import { FeedItem } from "@/lib/types";
import { NewsCard } from "@/components/news/news-card";
import { WriteupCard } from "@/components/writeup/writeup-card";
import { VideoCard } from "@/components/video/video-card";
import { Bookmark, Newspaper, FileCode, Video } from "lucide-react";
import { ArticleCardType } from "@/db/news/data";
import { WriteupCardType } from "@/db/writeup/data";
import { VideoCardType } from "@/db/video/data";
import { cn } from "@/lib/utils";

export default function SavedPage() {
    const favorites = useUserStateStore((state) => state.favorites);
    const hasHydrated = useUserStateStore((state) => state._hasHydrated);

    const [savedItems, setSavedItems] = useState<FeedItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const initialFetchDone = useRef(false);

    // 1. Initial Fetch: Only hit the database ONCE when the page loads
    useEffect(() => {
        if (hasHydrated && !initialFetchDone.current) {
            initialFetchDone.current = true;

            getSavedItems(favorites)
                .then((items) => {
                    setSavedItems(items);
                })
                .catch((error) => {
                    console.error("Failed to fetch saved items:", error);
                    setSavedItems([]);
                })
                .finally(() => {
                    setIsLoading(false);
                });
        }
    }, [favorites, hasHydrated]);

    // 2. Local Filtering: Instantly remove items when un-saved (No DB refetch!)
    const visibleItems = savedItems.filter((item) =>
        favorites.some((fav) => fav.id === item.id)
    );

    // 3. Group items by type for categorized sections
    const newsItems = visibleItems.filter(i => i.type === "news");
    const writeupItems = visibleItems.filter(i => i.type === "writeup");
    const videoItems = visibleItems.filter(i => i.type === "video");

    return (
        <div className="flex flex-col">

            {/* Content */}
            {isLoading ? (
                <div className="flex justify-center py-20">
                    <div className="border-2 border-border bg-card px-6 py-3 text-xs font-mono text-dim shadow-[4px_4px_0px_0px_#1a1a1a] animate-pulse">
                        FETCHING_SAVED_ITEMS...
                    </div>
                </div>
            ) : visibleItems.length === 0 ? (
                /* Empty State */
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <Bookmark className="h-12 w-12 text-border" strokeWidth={1.5} />
                    <div className="border-2 border-dashed border-border px-6 py-3 text-xs font-mono text-muted-foreground">
            // NO_SAVED_ITEMS
                    </div>
                    <p className="text-sm text-dim">Click the bookmark icon on any feed to save it here.</p>
                </div>
            ) : (
                /* Categorized Sections */
                <div className="flex flex-col gap-12">

                     {videoItems.length > 0 && (
                        <section>
                            <div className="my-6 flex items-center gap-4 border-b border-border pb-3">
                                <Video className="h-5 w-5 text-primary" />
                                <div className="flex flex-col">
                                    <h2 className="text-lg font-extrabold uppercase tracking-tight text-foreground">Saved Videos</h2>
                                </div>
                            </div>
                            <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto no-scrollbar pb-4 md:pb-0">
                                {videoItems.map((item, index) => {
                                    const videoItem = {
                                        ...item,
                                        thumbnail_url: item.image,
                                        published_at: item.published_at ? new Date(item.published_at) : null
                                    } as unknown as VideoCardType;
                                    return (
                                        <div key={item.id} className={(videoItems.length!==1) ? "w-[85%] md:w-auto shrink-0 flex flex-col": "w-full shrink-0 flex flex-col"}>
                                            <VideoCard video={videoItem} index={index} basePath="/video" />
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                    )}

                    
                    {/* Saved Writeups Section */}
                    {writeupItems.length > 0 && (
                        <section>
                            <div className="my-6 flex items-center gap-4 border-b border-border pb-3">
                                <FileCode className="h-5 w-5 text-primary" />
                                <div className="flex flex-col">
                                    <h2 className="text-lg font-extrabold uppercase tracking-tight text-foreground">Saved Writeups</h2>
                                </div>
                            </div>
                            <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto no-scrollbar pb-4 md:pb-0">
                                {writeupItems.map((item, index) => {
                                    const writeupItem = { ...item, cover_image: item.image, pub_date: item.date } as unknown as WriteupCardType;
                                    return (
                                        <div key={item.id} className={(writeupItems.length!==1) ? "w-[85%] md:w-auto shrink-0 flex flex-col": "w-full shrink-0 flex flex-col"}>
                                            <WriteupCard writeup={writeupItem} index={index} basePath="/writeup" />
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                    )}

                    {/* Saved News Section */}
                    {newsItems.length > 0 && (
                        <section>
                            <div className="my-6 flex items-center gap-4 border-b border-border pb-3">
                                <Newspaper className="h-5 w-5 text-primary" />
                                <div className="flex flex-col">
                                    <h2 className="text-lg font-extrabold uppercase tracking-tight text-foreground">Saved News</h2>
                                </div>
                            </div>
                            <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto no-scrollbar pb-4 md:pb-0">
                                {newsItems.map((item, index) => {
                                    const newsItem = { ...item, image_url: item.image } as unknown as ArticleCardType;
                                    return (
                                        <div key={item.id} className={(newsItems.length!==1) ? "w-[85%] md:w-auto shrink-0 flex flex-col": "w-full shrink-0 flex flex-col"}>
                                            <NewsCard article={newsItem} index={index} basePath="/news" />
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                    )}

                </div>
            )}
        </div>
    );
}