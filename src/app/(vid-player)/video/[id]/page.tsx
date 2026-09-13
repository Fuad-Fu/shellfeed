import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getVideoById, getOtherVideos } from "@/db/video/data";
import { ExternalLink, Eye, Clock, ArrowLeft } from "lucide-react";
import { WatchTracker } from "@/components/video/watch-tracker";

const formatDuration = (seconds: number | null) => {
    if (!seconds) return "";
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
};

const formatViews = (views: number | null) => {
    if (!views) return "0";
    if (views >= 1000000) return (views / 1000000).toFixed(1) + "M";
    if (views >= 1000) return (views / 1000).toFixed(1) + "K";
    return views.toString();
};

export default async function VideoPlayerPage({
    params,
    searchParams,
}: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ from?: string }>;
}) {
    const { id } = await params;
    const { from } = await searchParams;

    const [video, otherVideos] = await Promise.all([
        getVideoById(id),
        getOtherVideos(id, 10)
    ]);

    if (!video) {
        notFound();
    }

    // Enforce 'en-US' to prevent SSR hydration mismatch errors
    const formattedDate = video.published_at
        ? new Date(video.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
        : "";

    const backHref = from || "/video";

    return (
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
            
            {/* Back to Feed Button */}
            <Link href={backHref} className="flex w-fit items-center gap-2 text-xs uppercase tracking-widest text-dim transition-colors hover:text-primary">
                <ArrowLeft className="h-4 w-4" />
                Back to Feed
            </Link>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">

                {/* MAIN COLUMN: Player & Details */}
                <div className="flex flex-col gap-6">
                    {/* 1. Add the Watch Tracker here! */}
                    <WatchTracker id={video.id} />

                    {/* Video Player */}
                    <div className="relative aspect-video w-full overflow-hidden border border-border bg-black">
                        <iframe
                            src={`https://www.youtube.com/embed/${video.video_id}?autoplay=1`}
                            title={video.title}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute inset-0 h-full w-full"
                        />
                    </div>

                    {/* Title & Metadata */}
                    <div className="flex flex-col gap-3 border-b border-border pb-6">
                        <h1 className="text-xl font-bold leading-tight tracking-tight md:text-2xl">
                            {video.title}
                        </h1>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-dim">
                            <span className="flex items-center gap-1.5 font-medium text-foreground">
                                <span className="h-2 w-2 bg-primary" /> {video.channel_title || "Unknown Channel"}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Eye className="h-3 w-3" /> {formatViews(video.view_count)} views
                            </span>
                            {video.duration_seconds ? (
                                <span className="flex items-center gap-1.5">
                                    <Clock className="h-3 w-3" /> {formatDuration(video.duration_seconds)}
                                </span>
                            ) : null}
                            <span>· {formattedDate}</span>
                            <a
                                href={video.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ml-auto flex items-center gap-1.5 text-primary hover:underline"
                            >
                                YouTube <ExternalLink className="h-3 w-3" />
                            </a>
                        </div>
                    </div>

                    {/* AI Security Analysis */}
                    {video.reasoning && (
                        <div className="border border-primary/20 bg-primary/5 p-4">
                            <span className="text-[0.65rem] uppercase tracking-widest text-primary flex items-center gap-2 mb-2">
                                <span className="h-1.5 w-1.5 bg-primary animate-pulse" /> AI Security Analysis
                            </span>
                            <p className="text-sm text-foreground/90">{video.reasoning}</p>
                        </div>
                    )}

                    {/* Description */}
                    <div>
                        <h3 className="text-[0.65rem] uppercase tracking-widest text-muted-foreground mb-2">Description</h3>
                        <p className="text-sm leading-relaxed text-dim whitespace-pre-line">
                            {video.description || "No description available."}
                        </p>
                    </div>
                </div>

                {/* SIDEBAR: Up Next */}
                <aside className="flex flex-col gap-4">
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-dim border-b border-border pb-2">
                        Up Next
                    </h2>

                    <div className="flex flex-col gap-4">
                        {otherVideos.map((vid) => (
                            <Link
                                key={vid.id}
                                href={`/video/${vid.id}?from=${backHref}`} // Keep them in the immersive layout
                                className="group flex gap-3"
                            >
                                {/* Thumbnail */}
                                <div className="relative h-20 w-36 shrink-0 overflow-hidden border border-border bg-muted/20">
                                    {vid.thumbnail_url ? (
                                        <Image
                                            src={vid.thumbnail_url}
                                            alt={vid.title}
                                            fill
                                            sizes="144px"
                                            className="object-cover opacity-80 transition-all group-hover:scale-105 group-hover:opacity-100"
                                            unoptimized
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center">
                                            <span className="text-[0.6rem] text-muted-foreground">No Image</span>
                                        </div>
                                    )}
                                </div>

                                {/* Details */}
                                <div className="flex flex-col gap-1 pt-1">
                                    <h3 className="line-clamp-2 text-xs font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
                                        {vid.title}
                                    </h3>
                                    <span className="text-[0.65rem] text-muted-foreground">{vid.channel_title}</span>
                                    <span className="text-[0.65rem] text-muted-foreground">
                                        {formatDuration(vid.duration_seconds)}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </aside>

            </div>
        </div>
    );
}