import { getVideosFeed } from "@/db/video/data";
import { FeedLoader } from "@/components/shared/feed-loader";
import { VideoCard } from "@/components/video/video-card";

export async function VideoGrid({ query, tag }: { query: string; tag: string }) {
    const initialVideos = await getVideosFeed(query, tag, 7, 0);

    if (initialVideos.length === 0) {
        return (
            <div className="border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                {query || tag ? (
                    <span>No videos found matching your filters.</span>
                ) : (
                    <span>No videos found.</span>
                )}
            </div>
        );
    }


    const fetchMoreVideos = async (offset: number) => {
        "use server";
        return getVideosFeed(query, tag, 4, offset);
    };

    return (
        <FeedLoader
            type="video"
            initialItems={initialVideos}
            fetchMore={fetchMoreVideos}
            query={query}
            basePath="/video"
        />
    );
}