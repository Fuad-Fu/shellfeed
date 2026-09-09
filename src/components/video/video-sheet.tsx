"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink, Eye, Clock } from "lucide-react";

const fetchVideo = async (id: string) => {
    const res = await fetch(`/api/video/${id}`);
    if (!res.ok) throw new Error("Network response was not ok");
    return res.json();
};

// Helper to format duration from seconds to M:SS
const formatDuration = (seconds: number | null) => {
    if (!seconds) return "";
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
};

// Helper to format big numbers (e.g., 1500 -> 1.5K)
const formatViews = (views: number | null) => {
    if (!views) return "0";
    if (views >= 1000000) return (views / 1000000).toFixed(1) + "M";
    if (views >= 1000) return (views / 1000).toFixed(1) + "K";
    return views.toString();
};

function SheetLogic() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const videoId = searchParams.get("vid");
    const isOpen = !!videoId;

    const { data: video, isLoading, isError } = useQuery({
        queryKey: ["video", videoId],
        queryFn: () => fetchVideo(videoId!),
        enabled: isOpen,
    });

    const handleOpenChange = (open: boolean) => {
        if (!open) {
            const params = new URLSearchParams(searchParams.toString());
            params.delete("vid");
            const queryString = params.toString();
            const newUrl = queryString ? `${pathname}?${queryString}` : pathname;
            router.replace(newUrl, { scroll: false });
        }
    };

    return (
        <Sheet open={isOpen} onOpenChange={handleOpenChange}>
            <SheetContent
                side="right"
                className="w-full! md:max-w-4xl! overflow-y-auto border-l border-border bg-background p-0 inset-y-0 right-0! sm:right-10! lg:right-[calc((100vw-1200px)/2+40px)]! 2xl:right-[calc((100vw-1440px)/2+40px)]!"
            >
                {isLoading ? (
                    <div className="flex flex-col">
                        <Skeleton className="aspect-video w-full" />
                        <div className="p-6">
                            <Skeleton className="h-6 w-3/4 mb-4" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    </div>
                ) : isError ? (
                    <div className="p-8 text-sm text-destructive">Error loading video. Check console.</div>
                ) : video ? (
                    <>
                        {/* 1. The Video Player (Responsive 16:9) */}
                        <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-black">
                            <iframe
                                src={`https://www.youtube.com/embed/${video.video_id}?autoplay=1`}
                                title={video.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="absolute inset-0 h-full w-full"
                            />
                        </div>

                        <SheetHeader className="p-6 text-left border-b border-border">
                            <SheetTitle className="text-xl font-bold leading-tight tracking-tight md:text-2xl">
                                {video.title}
                            </SheetTitle>

                            {/* Video Metadata Row */}
                            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-dim">
                                <span className="flex items-center gap-1.5">
                                    <span className="h-2 w-2 bg-primary" /> {video.channel_title || "Unknown"}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Eye className="h-3 w-3" /> {formatViews(video.view_count)} views
                                </span>
                                {video.duration_seconds && (
                                    <span className="flex items-center gap-1.5">
                                        <Clock className="h-3 w-3" /> {formatDuration(video.duration_seconds)}
                                    </span>
                                )}
                                <a
                                    href={video.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="ml-auto flex items-center gap-1.5 text-primary hover:underline"
                                >
                                    YouTube <ExternalLink className="h-3 w-3" />
                                </a>
                            </div>
                        </SheetHeader>

                        {/* AI Reasoning & Description */}
                        <div className="p-6 flex flex-col gap-6">
                            {video.reasoning && (
                                <div className="border border-primary/20 bg-primary/5 p-4">
                                    <span className="text-[0.65rem] uppercase tracking-widest text-primary flex items-center gap-2 mb-2">
                                        <span className="h-1.5 w-1.5 bg-primary animate-pulse" /> AI Security Analysis
                                    </span>
                                    <p className="text-sm text-foreground/90">{video.reasoning}</p>
                                </div>
                            )}

                            <div>
                                <h3 className="text-[0.65rem] uppercase tracking-widest text-muted-foreground mb-2">Description</h3>
                                <p className="text-sm leading-relaxed text-dim whitespace-pre-line">
                                    {video.description || "No description available."}
                                </p>
                            </div>
                        </div>
                    </>
                ) : null}
            </SheetContent>
        </Sheet>
    );
}

export function VideoSheet() {
    return (
        <Suspense fallback={null}>
            <SheetLogic />
        </Suspense>
    );
}