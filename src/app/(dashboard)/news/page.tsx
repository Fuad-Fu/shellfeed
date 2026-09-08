import { getNewsFeed } from "@/db/news/data";
import { NewsCard } from "@/components/news/news-card";

export const revalidate = 300;

export default async function NewsPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string }>;
}) {
    const { q } = await searchParams;
    const query = q || "";

    const news = await getNewsFeed(query, 50);

    return (
        <div className="flex flex-col">
            <div className="mb-6 flex items-center gap-2 border-b border-border pb-2">
                <h1 className="text-xl font-bold uppercase tracking-tight text-foreground">
                    <span className="text-primary">~/</span> news
                </h1>
                <span className="ml-auto text-xs text-muted-foreground">
                    {news.length} articles
                </span>
            </div>

            {news.length > 0 ? (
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
            ) : (
                <div className="border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                    {query ? (
                        <span>No articles found matching "{query}".</span>
                    ) : (
                        <span>No news articles found.</span>
                    )}
                </div>
            )}
        </div>
    );
}