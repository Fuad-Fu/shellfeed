import { Flame } from "lucide-react";
import { getTopFeeds, searchArticles } from "@/db/news/data";
import { getTopWriteup, searchWriteup } from "@/db/writeup/data";
import { getTopVideos, searchVideos } from "@/db/video/data";
import { NewsCard } from "@/components/news/news-card";
import { WriteupCard } from "@/components/writeup/writeup-card";
import { VideoCard } from "@/components/video/video-card";

export async function TopFeeds({ query = "" }: { query?: string }) {
    const [news, writeups, videos] = await Promise.all([
        query ? searchArticles(query, 50) : getTopFeeds(3),
        query ? searchWriteup(query, 50) : getTopWriteup(3),
        query ? searchVideos(query, 50) : getTopVideos(3), // <-- Add videos
    ]);

    if (query && news.length === 0 && writeups.length === 0 && videos.length === 0) {
        return (
            <section className="mb-12">
                <div className="mb-4 flex items-center gap-2 border-b border-border pb-2">
                    <Flame className="h-4 w-4 text-primary" />
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-dim">Search Results</h2>
                </div>
                <div className="border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                    No articles found matching "{query}".
                </div>
            </section>
        );
    }

    return (
        <div className="flex flex-col gap-12">
            {news.length > 0 && (
                <section className="mb-5">
                    <div className="mb-4 flex items-center gap-2 border-b border-border pb-2">
                        <Flame className="h-4 w-4 text-primary" />
                        <h2 className="text-sm font-semibold uppercase tracking-widest text-dim">
                            {query ? `News Results for "${query}"` : "Top News"}
                        </h2>
                        <span className="ml-auto text-[0.65rem] text-muted-foreground">{news.length} articles</span>
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {news.map((article, index) => (
                            <NewsCard key={article.id} article={article} index={index} query={query} />
                        ))}
                    </div>
                </section>
            )}

            {writeups.length > 0 && (
                <section className="mb-5">
                    <div className="mb-4 flex items-center gap-2 border-b border-border pb-2">
                        <Flame className="h-4 w-4 text-primary" />
                        <h2 className="text-sm font-semibold uppercase tracking-widest text-dim">
                            {query ? `Writeup Results for "${query}"` : "Top Writeups"}
                        </h2>
                        <span className="ml-auto text-[0.65rem] text-muted-foreground">{writeups.length} articles</span>
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {writeups.map((writeup, index) => (
                            <WriteupCard key={writeup.id} writeup={writeup} index={index} query={query} />
                        ))}
                    </div>
                </section>
            )}

            {videos.length > 0 && (
                <section className="mb-5">
                    <div className="mb-4 flex items-center gap-2 border-b border-border pb-2">
                        <Flame className="h-4 w-4 text-primary" />
                        <h2 className="text-sm font-semibold uppercase tracking-widest text-dim">
                            {query ? `Video Results for "${query}"` : "Top Videos"}
                        </h2>
                        <span className="ml-auto text-[0.65rem] text-muted-foreground">{videos.length} videos</span>
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {videos.map((video, index) => (
                            <VideoCard key={video.id} video={video} index={index} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}