import { getNewsFeed } from "@/db/news/data";
import { FeedLoader } from "../shared/feed-loader";
import { NewsCard } from "./news-card";

// This async component does the fetching
export async function NewsGrid({ query, tag }: { query: string; tag: string }) {
    const initialNews = await getNewsFeed(query, tag, 7, 0);
    if (initialNews.length === 0) {
        return (
            <div className="border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                {query || tag ? (
                    <span>No articles found matching your filters.</span>
                ) : (
                    <span>No news articles found.</span>
                )}
            </div>
        );
    }
    const fetchMoreNews = async (offset: number) => {
        "use server";
        return getNewsFeed(query, tag, 4, offset);
    };

    return (
        <FeedLoader
            type="news"
            initialItems={initialNews}
            fetchMore={fetchMoreNews}
            query={query}
            basePath="/news"
        />
    );
}