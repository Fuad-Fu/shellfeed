"use client";

import Link from "next/link";
import Image from "next/image";
import { type ArticleCardType } from "@/db/news/data";
import { cn } from "@/lib/utils";
import { SaveButton } from "@/components/shared/save-button";
import { useUserStateStore } from "@/stores/user-state-store";
import { CheckCheck } from "lucide-react";
import { DismissButton } from "../shared/dismiss-button";

interface NewsCardProps {
    article: ArticleCardType;
    index: number;
    query?: string;
    basePath?: string;
    isCarousel?: boolean;
}

export function NewsCard({ article, index, query, basePath = "/news", isCarousel = false }: NewsCardProps) {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    params.set("nid", article.id.toString());
    const href = `${basePath}?${params.toString()}`;

    const isRead = useUserStateStore((state) => state.isRead(article.id.toString()));
    const hasHydrated = useUserStateStore((state) => state._hasHydrated);
    const showRead = hasHydrated && isRead;

    return (
        <Link
            href={href}
            scroll={false}
            className={cn(
                "group flex h-full md:w-auto flex-col border-2 border-border bg-card shadow-[4px_4px_0px_0px_#1a1a1a] transition-all hover:border-primary/50 hover:shadow-[4px_4px_0px_0px_#00ff88] hover:-translate-x-1 hover:-translate-y-1 relative",
                isCarousel && "w-[85%] shrink-0"
            )}
        >
            <div className="relative h-40 w-full overflow-hidden border-b-2 border-border bg-muted/20">
                {article.image_url ? (
                    <Image
                        src={article.image_url}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover opacity-80 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                        unoptimized
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center">
                        <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">No Image</span>
                    </div>
                )}

                <div className="absolute left-0 top-0 z-10 bg-background/80 px-3 py-1.5 text-xs font-bold text-foreground backdrop-blur-sm">
                    {String(index + 1).padStart(2, "0")}
                </div>

                <div className="absolute right-2 top-2 z-10">
                    <SaveButton id={article.id.toString()} type="news" />
                </div>
            </div>

            <div className="absolute right-2 top-2 z-10 flex items-center gap-2">
                <DismissButton id={article.id.toString()} />
                <SaveButton id={article.id.toString()} type="news" />
            </div>

            <div className="flex flex-1 flex-col p-5">
                <h3 className={cn(
                    "line-clamp-2 text-base tracking-tighter font-sans leading-snug transition-colors group-hover:text-primary",
                    showRead ? "text-dim" : "text-foreground"
                )}>
                    {article.title}
                </h3>

                <div className="mt-auto flex items-center gap-2 pt-4 border-t-2 border-border">
                    {showRead ? (
                        <span className="flex items-center gap-1 text-[0.65rem] font-mono uppercase tracking-wide text-primary">
                            <CheckCheck className="h-3 w-3" /> Read
                        </span>
                    ) : (
                        <span className="text-[0.65rem] font-mono uppercase tracking-wide text-dim">
                            SRC: THN
                        </span>
                    )}

                    <span className="ml-auto border-2 border-primary bg-primary/10 px-2 py-0.5 text-[0.65rem] font-bold text-primary">
                        SCORE: {article.score.toFixed(1)}
                    </span>
                </div>
            </div>
        </Link>
    );
}