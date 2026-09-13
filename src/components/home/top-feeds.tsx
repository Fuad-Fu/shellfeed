import { FileCode, Flame, Newspaper, Video } from "lucide-react";
import Link from "next/link";
import { getRandomTopFeeds, searchArticles } from "@/db/news/data";
import { getRandomTopWriteup, searchWriteup } from "@/db/writeup/data";
import { getRandomTopVideos, searchVideos } from "@/db/video/data";
import { NewsCard } from "@/components/news/news-card";
import { WriteupCard } from "@/components/writeup/writeup-card";
import { VideoCard } from "@/components/video/video-card";

export async function TopFeeds({ query = "" }: { query?: string }) {
    // 1. If searching, fetch 3 search results. Otherwise, fetch the cached random 3.
    const [news, writeups, videos] = await Promise.all([
        query ? searchArticles(query, 3) : getRandomTopFeeds(),
        query ? searchWriteup(query, 3) : getRandomTopWriteup(),
        query ? searchVideos(query, 3) : getRandomTopVideos(),
    ]);

    if (query && news.length === 0 && writeups.length === 0 && videos.length === 0) {
        return (
            <section className="mb-12">
                <div className="mb-4 flex items-center gap-2 border-b-2 border-border pb-3">
                    <Flame className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-extrabold uppercase tracking-tight text-dim">Search Results</h2>
                </div>
                <div className="border-2 border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                    No articles found matching "{query}".
                </div>
            </section>
        );
    }

    return (
        <div className="flex flex-col gap-12">
            {videos.length > 0 && (
                <section className="mb-5">
                    <div className="mb-6 flex items-center justify-between border-b-2 border-border pb-3">
                        <div className="flex items-center gap-3">
                            <Video className="h-5 w-5 text-primary" />
                            <h2 className="text-base font-extrabold uppercase text-foreground">
                                {query ? `Video Results` : "Top Videos"}
                            </h2>
                        </div>
                        {!query && (
                            <Link href="/video" className="flex items-center gap-2 border-2 border-border bg-card px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-dim hover:border-primary hover:text-primary transition-all shadow-[2px_2px_0px_0px_#1a1a1a] hover:shadow-[3px_3px_0px_0px_#00ff88]">
                                View All
                            </Link>
                        )}
                    </div>
                    <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto no-scrollbar pb-4 md:pb-0">
                        {videos.map((video, index) => (
                            <VideoCard key={video.id} video={video} index={index} isCarousel />
                        ))}
                    </div>
                </section>
            )}

            {writeups.length > 0 && (
                <section className="mb-5">
                    <div className="mb-6 flex items-center justify-between border-b-2 border-border pb-3">
                        <div className="flex items-center gap-3">
                            <FileCode className="h-5 w-5 text-primary" />
                            <h2 className="text-base font-extrabold uppercase text-foreground">
                                {query ? `Writeup Results` : "Top Writeups"}
                            </h2>
                        </div>
                        {!query && (
                            <Link href="/writeup" className="flex items-center gap-2 border-2 border-border bg-card px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-dim hover:border-primary hover:text-primary transition-all shadow-[2px_2px_0px_0px_#1a1a1a] hover:shadow-[3px_3px_0px_0px_#00ff88]">
                                View All
                            </Link>
                        )}
                    </div>
                    <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto no-scrollbar pb-4 md:pb-0">
                        {writeups.map((writeup, index) => (
                            <WriteupCard key={writeup.id} writeup={writeup} index={index} query={query} isCarousel />
                        ))}
                    </div>
                </section>
            )}

            {news.length > 0 && (
                <section className="mb-5">
                    <div className="mb-6 flex items-center justify-between border-b-2 border-border pb-3">
                        <div className="flex items-center gap-3">
                            <Newspaper className="h-5 w-5 text-primary" />
                            <h2 className="text-base font-extrabold uppercase text-foreground">
                                {query ? `News Results` : "Top News"}
                            </h2>
                        </div>
                        {!query && (
                            <Link href="/news" className="flex items-center gap-2 border-2 border-border bg-card px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-dim hover:border-primary hover:text-primary transition-all shadow-[2px_2px_0px_0px_#1a1a1a] hover:shadow-[3px_3px_0px_0px_#00ff88]">
                                View All
                            </Link>
                        )}
                    </div>
                    <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto no-scrollbar pb-4 md:pb-0">
                        {news.map((article, index) => (
                            <NewsCard key={article.id} article={article} index={index} query={query} isCarousel />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}