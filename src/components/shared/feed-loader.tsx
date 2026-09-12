"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { NewsCard } from "@/components/news/news-card";
import { WriteupCard } from "@/components/writeup/writeup-card";
import { VideoCard } from "@/components/video/video-card";
import { ArticleCardType } from "@/db/news/data";
import { WriteupCardType } from "@/db/writeup/data";
import { VideoCardType } from "@/db/video/data";

type FeedItemType = ArticleCardType | WriteupCardType | VideoCardType;

interface FeedLoaderProps {
    type: "news" | "writeup" | "video";
    initialItems: FeedItemType[];
    fetchMore: (offset: number) => Promise<FeedItemType[]>;
    query: string;
    basePath: string;
}

const INITIAL_PAGE_SIZE = 6;
const LOAD_MORE_PAGE_SIZE = 3;

export function FeedLoader({
    type,
    initialItems,
    fetchMore,
    query,
    basePath,
}: FeedLoaderProps) {
    // 1. If initialItems has 7, we know there's more. We slice off the 7th item.
    const hasMoreInitially = initialItems.length > INITIAL_PAGE_SIZE;
    const [items, setItems] = useState<FeedItemType[]>(initialItems.slice(0, INITIAL_PAGE_SIZE));
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(hasMoreInitially);

    const handleLoadMore = async () => {
        setIsLoading(true);

        try {
            // 2. Fetch 4 items (3 + 1)
            const fetched = await fetchMore(items.length);

            // 3. If we got 4 items, there's another page after this one.
            const hasMoreNow = fetched.length > LOAD_MORE_PAGE_SIZE;

            // 4. Slice off the 4th item so we only display exactly 3 new ones.
            const newItems = hasMoreNow ? fetched.slice(0, LOAD_MORE_PAGE_SIZE) : fetched;

            if (newItems.length > 0) {
                setItems((prev) => [...prev, ...newItems]);

                // 5. Scroll to the new items smoothly (center prevents weird jumping)
                setTimeout(() => {
                    const firstNewItemIndex = items.length; // items.length is still the old length here
                    const newCardElement = document.getElementById(`feed-card-${firstNewItemIndex}`);

                    if (newCardElement) {
                        // Changed block to "center" for smoother UX
                        newCardElement.scrollIntoView({ behavior: "smooth", block: "center" });
                    }
                }, 100);
            }

            setHasMore(hasMoreNow);
        } catch (error) {
            console.error("Failed to load more:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const renderCard = (item: FeedItemType, index: number) => {
        if (type === "news") return <NewsCard article={item as ArticleCardType} index={index} query={query} basePath={basePath} />;
        if (type === "writeup") return <WriteupCard writeup={item as WriteupCardType} index={index} query={query} basePath={basePath} />;
        if (type === "video") return <VideoCard video={item as VideoCardType} index={index} query={query} basePath={basePath} />;
        return null;
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {items.map((item, index) => (
                    <div key={item.id} id={`feed-card-${index}`}>
                        {renderCard(item, index)}
                    </div>
                ))}
            </div>

            <div className="mt-8 flex justify-center">
                {hasMore ? (
                    <button
                        onClick={handleLoadMore}
                        disabled={isLoading}
                        className="group flex items-center gap-2 border-2 border-border bg-card px-6 py-3 text-xs font-bold uppercase tracking-widest text-dim hover:border-primary hover:text-primary transition-all shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-[6px_6px_0px_0px_#00ff88] hover:-translate-x-1 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            "Fetching..."
                        ) : (
                            <>
                                Load More <ArrowDown className="h-4 w-4 group-hover:animate-bounce" />
                            </>
                        )}
                    </button>
                ) : (
                    <div className="border-2 border-dashed border-border px-6 py-3 text-xs font-mono text-muted-foreground">
            // END_OF_FEED
                    </div>
                )}
            </div>
        </div>
    );
}