"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { NewsCard } from "@/components/news/news-card";
import { WriteupCard } from "@/components/writeup/writeup-card";
import { VideoCard } from "@/components/video/video-card";
import { ArticleCardType } from "@/db/news/data";
import { WriteupCardType } from "@/db/writeup/data";
import { VideoCardType } from "@/db/video/data";
import { useUserStateStore } from "@/stores/user-state-store";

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
    const hasMoreInitially = initialItems.length > INITIAL_PAGE_SIZE;
    const [items, setItems] = useState<FeedItemType[]>(initialItems.slice(0, INITIAL_PAGE_SIZE));
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(hasMoreInitially);

    const readItems = useUserStateStore((state) => state.read);
    const watchedItems = useUserStateStore((state) => state.watched);
    const hiddenItems = useUserStateStore((state) => state.hidden);
    const showUnreadOnly = useUserStateStore((state) => state.showUnreadOnly);
    const hasHydrated = useUserStateStore((state) => state._hasHydrated);

    const readOrWatchedIds = type === "video" ? watchedItems : readItems;

    const visibleItems = hasHydrated
        ? items.filter(item => {
            const isDismissed = hiddenItems.includes(item.id);
            const isReadOrWatched = readOrWatchedIds.includes(item.id);

            if (isDismissed) return false;
            if (showUnreadOnly && isReadOrWatched) return false;

            return true;
        })
        : items;

    const handleLoadMore = async () => {
        setIsLoading(true);
        try {
            const fetched = await fetchMore(items.length);
            const hasMoreNow = fetched.length > LOAD_MORE_PAGE_SIZE;
            const newItems = hasMoreNow ? fetched.slice(0, LOAD_MORE_PAGE_SIZE) : fetched;

            if (newItems.length > 0) {
                setItems((prev) => [...prev, ...newItems]);
                
                // 1. Get the ID of the first newly loaded item
                const firstNewItemId = newItems[0].id;
                
                setTimeout(() => {
                    // 2. Find the DOM element by the item's UUID
                    const newCardElement = document.getElementById(`card-${firstNewItemId}`);
                    if (newCardElement) {
                        newCardElement.scrollIntoView({ behavior: "smooth"});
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
        <div className="flex flex-col gap-6 px-2">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {visibleItems.map((item, index) => (
                    // 3. Use item.id for the DOM ID so we can scroll to it perfectly
                    <div key={item.id} id={`card-${item.id}`}>
                        {renderCard(item, index)}
                    </div>
                ))}
            </div>

            <div className="my-5 flex justify-center">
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