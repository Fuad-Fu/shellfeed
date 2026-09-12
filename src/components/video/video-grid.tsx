import { getVideosFeed } from "@/db/video/data";
import { VideoCard } from "@/components/video/video-card";

export async function VideoGrid({ query, tag }: { query: string; tag: string }) {
    const videos = await getVideosFeed(query, tag, 50);

    if (videos.length === 0) {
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

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((video, index) => (
                <VideoCard
                    key={video.id}
                    video={video}
                    index={index}
                    query={query}
                    basePath="/video"
                />
            ))}
        </div>
    );
}