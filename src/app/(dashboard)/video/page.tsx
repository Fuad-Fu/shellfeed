import { getVideosFeed } from "@/db/video/data";
import { VideoCard } from "@/components/video/video-card";

export const revalidate = 300;

export default async function VideosPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string }>;
}) {
    const { q } = await searchParams;
    const query = q || "";

    const videos = await getVideosFeed(query, 50);

    return (
        <div className="flex flex-col">
            <div className="mb-6 flex items-center gap-2 border-b border-border pb-2">
                <h1 className="text-xl font-bold uppercase tracking-tight text-foreground">
                    <span className="text-primary">~/</span> videos
                </h1>
                <span className="ml-auto text-xs text-muted-foreground">
                    {videos.length} videos
                </span>
            </div>

            {videos.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {videos.map((video, index) => (
                        <VideoCard
                            key={video.id}
                            video={video}
                            index={index}
                        />
                    ))}
                </div>
            ) : (
                <div className="border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                    {query ? (
                        <span>No videos found matching "{query}".</span>
                    ) : (
                        <span>No videos found.</span>
                    )}
                </div>
            )}
        </div>
    );
}