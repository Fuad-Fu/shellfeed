import { getNewsFeed } from "@/db/news/data";
import { NewsCard } from "@/components/news/news-card";

// This async component does the fetching
export async function NewsGrid({ query, tag }: { query: string; tag: string }) {
    const news = await getNewsFeed(query, tag, 50);
    if (news.length === 0) {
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

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {news.map((article, index) => (
                <NewsCard
                    key={article.id}
                    article={article}
                    index={index}
                    query={query}
                    basePath="/news"
                />
            ))}
        </div>
    );
}