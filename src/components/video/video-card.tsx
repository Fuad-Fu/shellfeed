import Link from "next/link";
import Image from "next/image";
import { type VideoCardType } from "@/db/video/data";
import { cn } from "@/lib/utils";

interface VideoCardProps {
    video: VideoCardType;
    index: number;
    query?: string;
    basePath?: string;
    isCarousel?: boolean;
}

export function VideoCard({ video, index, query, basePath = "/video", isCarousel = false }: VideoCardProps) {
    // 1. Construct the URL, preserving the search query if it exists
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    
    const queryString = params.toString();
    const href = `/video/${video.id}${queryString ? `?${queryString}` : ""}`;
    
    const dateStr = video.published_at ? new Date(video.published_at).toLocaleDateString() : "";

    return (
        <Link
            href={href}
            scroll={false}
            // Conditionally add w-[85%] and shrink-0 if it's in the carousel
            className={cn(
                "group flex md:w-auto h-full flex-col border-2 border-border bg-card shadow-[4px_4px_0px_0px_#1a1a1a] transition-all hover:border-primary/50 hover:shadow-[4px_4px_0px_0px_#00ff88] hover:-translate-x-1 hover:-translate-y-1",
                isCarousel && "w-[85%] shrink-0"
            )}
        >
            <div className="relative h-40 w-full overflow-hidden border-b border-border bg-muted/20">
                {video.thumbnail_url ? (
                    <Image
                        src={video.thumbnail_url}
                        alt={video.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover opacity-80 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                        unoptimized
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center">
                        <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">No Thumbnail</span>
                    </div>
                )}
                <div className="absolute left-0 top-0 z-10 bg-background/80 px-3 py-1.5 text-xs font-bold text-foreground backdrop-blur-sm">
                    {String(index + 1).padStart(2, "0")}
                </div>
            </div>
            <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-2 text-base tracking-tighter font-sans leading-snug text-foreground transition-colors group-hover:text-primary">
                    {video.title}
                </h3>
                <div className="mt-auto flex items-center gap-2 pt-4 text-[0.65rem] uppercase tracking-wide text-dim">
                    <span className="h-1.5 w-1.5 bg-primary" />
                    {video.channel_title || "Unknown Channel"} · {dateStr}
                </div>
            </div>
        </Link>
    );
}