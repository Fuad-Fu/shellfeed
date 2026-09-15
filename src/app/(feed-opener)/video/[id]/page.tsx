import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getVideoById, getOtherVideos } from "@/db/video/data";
import { ExternalLink, Eye, Clock, ArrowLeft, Terminal } from "lucide-react";
import { WatchTracker } from "@/components/video/watch-tracker";
import { CurtainReveal } from "@/components/video/curtain-reveal"; // <-- Import the new component
import { CollapsibleDescription } from "@/components/video/collapsible-description";

const formatDuration = (seconds: number | null) => {
    if (!seconds) return "";

    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;

    if (h > 0) {
        return `${h}:${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`;
    } else {
        return `${m}:${s < 10 ? "0" : ""}${s}`;
    }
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

    const formattedDate = video.published_at
        ? new Date(video.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
        : "";

    const backHref = from || "/video";

    return (
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 py-6">

            <Link
                href={backHref}
                className="hidden md:flex w-fit -mx-4 items-center gap-2 border-2 border-border bg-card p-2 px-3 text-xs font-bold uppercase tracking-widest text-dim shadow-[2px_2px_0px_0px_#1a1a1a] transition-all hover:border-primary hover:text-primary hover:shadow-[3px_3px_0px_0px_#00ff88]"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Feed
            </Link>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">

                <div className="flex flex-col gap-10">
                    <WatchTracker id={video.id} />


                    <div className="relative aspect-video w-[calc(100%+2rem)]  md:w-full md:mx-0 -mx-4 overflow-hidden border-2 border-border bg-black shadow-[6px_6px_0px_0px_#1a1a1a]">
                        <iframe
                            src={`https://www.youtube.com/embed/${video.video_id}?autoplay=1`}
                            title={video.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute inset-0 h-full w-full"
                        />
                    </div>
                    {/* Title & Metadata */}
                    <div className="flex flex-col gap-6 border-b-2 border-border pb-6">
                        <h1 className="text-base md:text-xl font-bold font-sans leading-snug tracking-tighter text-foreground">
                            {video.title}
                        </h1>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-dim">
                            <span className="flex items-center gap-1.5 font-bold text-foreground">
                                <span className="h-2 w-2 bg-primary" /> {video.channel_title || "Unknown Channel"}
                            </span>

                            <span className="uppercase"> {formattedDate}</span>

                            <span className="flex items-center gap-1.5 uppercase">
                                <Eye className="h-3.5 w-3.5" /> {formatViews(video.view_count)} views
                            </span>
                            <a
                                href={video.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hidden ml-auto fmd:lex items-center gap-1.5 text-primary hover:underline"
                            >
                                YouTube <ExternalLink className="h-3 w-3" />
                            </a>
                        </div>
                    </div>

                    {video.reasoning && (
                        <div className="border-2 border-primary/30 bg-card shadow-[4px_4px_0px_0px_rgba(0,255,136,0.1)]">
                            <div className="flex items-center gap-2 border-b-2 border-primary/30 bg-primary/5 px-4 py-2">
                                <Terminal className="h-3.5 w-3.5 text-primary" />
                                <span className="text-[0.65rem] font-bold uppercase tracking-widest text-primary">
                                    AI FEED ANALYSIS
                                </span>
                            </div>
                            <p className="p-4 text-sm leading-relaxed text-foreground/90">{video.reasoning}</p>
                        </div>
                    )}

                    <CollapsibleDescription description={video.description} />
                </div>

                <aside className="flex flex-col gap-4">
                    <h2 className="border-b-2 border-border pb-2 text-sm font-bold uppercase tracking-widest text-dim">
                        More Videos
                    </h2>

                    <CurtainReveal>
                        <div className="md:mt-10 flex flex-col gap-4">
                            {otherVideos.map((vid) => (
                                <Link
                                    key={vid.id}
                                    href={`/video/${vid.id}?from=${backHref}`}
                                    className="group flex gap-3 border-2 border-transparent p-1 transition-all hover:border-border hover:bg-card hover:shadow-[2px_2px_0px_0px_#1a1a1a]"
                                >
                                    {/* Thumbnail */}
                                    <div className="relative h-20 w-36 shrink-0 overflow-hidden border-2 border-border bg-muted/20">
                                        {vid.thumbnail_url ? (
                                            <Image
                                                src={vid.thumbnail_url}
                                                alt={vid.title}
                                                fill
                                                sizes="144px"
                                                className="object-cover opacity-70 transition-all group-hover:scale-110 group-hover:opacity-100"
                                                unoptimized
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center">
                                                <span className="text-[0.6rem] text-muted-foreground">No Image</span>
                                            </div>
                                        )}
                                        {/* Duration badge overlay */}
                                        {vid.duration_seconds ? (
                                            <span className="absolute bottom-1 right-1 px-1 py-0.5 font-mono text-[0.6rem] text-primary">
                                                {formatDuration(vid.duration_seconds)}
                                            </span>
                                        ) : null}
                                    </div>

                                    {/* Details */}
                                    <div className="flex flex-col gap-1 pt-1">
                                        <h3 className="line-clamp-2 text-sm leading-snug text-foreground transition-colors group-hover:text-primary">
                                            {vid.title}
                                        </h3>
                                        <span className="text-[0.65rem] uppercase tracking-wide text-muted-foreground">{vid.channel_title}</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </CurtainReveal>
                </aside>

                <Link
                    href={backHref}
                    className=" md:hidden flex items-center justify-center"
                >
                    <span className="flex justify-center my-4 items-center gap-2 border-2 border-border bg-card p-2 px-3 text-xs font-bold uppercase tracking-widest text-dim shadow-[2px_2px_0px_0px_#1a1a1a]"> <ArrowLeft className="h-4 w-4" /> Back to Feed</span>
                </Link>
            </div>
        </div>
    );
}