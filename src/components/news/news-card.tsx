"use client";

import Link from "next/link";
import Image from "next/image";
import { type ArticleCardType } from "@/db/news/data";
import { cn } from "@/lib/utils";
import { SaveButton } from "@/components/shared/save-button";
import { useUserStateStore } from "@/stores/user-state-store";
import { CheckCheck } from "lucide-react";
import { DismissButton } from "../shared/dismiss-button";
import { usePathname } from "next/navigation"; // <-- Removed useSearchParams as we don't need it for dedicated pages


// Safe date formatter to prevent SSR hydration mismatch
const formatCardDate = (dateStr?: string | null) => {
    if (!dateStr) return "N/A";
    try {
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return dateStr;
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
        return dateStr;
    }
};


interface NewsCardProps {
    article: ArticleCardType;
    index: number;
    query?: string; // query is no longer needed for the URL, but keep it to not break parent components
    isCarousel?: boolean;
}

export function NewsCard({ article, index, isCarousel = false }: NewsCardProps) {
    const pathname = usePathname(); // e.g., "/", "/saved", "/news"

    // 1. Build URL for the dedicated immersive reading page, passing the origin path
    const href = `/news/${article.id}?from=${pathname}`;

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
            {/* ... Image and Button UI ... */}
            <div className="relative h-40 w-full overflow-hidden border-b-2 border-border bg-muted/20">
                {article.image_url ? (
                    <Image src={article.image_url} alt={article.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover opacity-80 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100" unoptimized />
                ) : (
                    <div className="flex h-full w-full items-center justify-center"><span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">No Image</span></div>
                )}
                <div className="absolute left-0 top-0 z-10 bg-background/80 px-3 py-1.5 text-xs font-bold text-foreground backdrop-blur-sm">{article.score}</div>
            </div>

            <div className="absolute right-2 top-2 z-10 flex items-center gap-2">
                {(pathname !== "/" && pathname !== "/saved") && <DismissButton id={article.id.toString()} />}
                <SaveButton id={article.id.toString()} type="news" />
            </div>

            {/* ... Body ... */}
            <div className="flex flex-1 flex-col p-5">
                <h3 className={cn("line-clamp-2 text-base tracking-tighter font-sans leading-snug transition-colors group-hover:text-primary", showRead ? "text-dim" : "text-foreground")}>{article.title}</h3>
                <div className="mt-auto flex items-center gap-2 pt-4">
                    {showRead ? (
                        <span className="flex items-center gap-1 text-[0.65rem] font-mono uppercase tracking-wide text-primary"><CheckCheck className="h-3 w-3" /> Read</span>
                    ) : (
                        <span className="text-[0.65rem] font-mono uppercase tracking-wide text-dim">SRC: THN</span>
                    )}
                    <span className="ml-auto px-2 py-0.5 text-[0.65rem] font-bold text-dim">{formatCardDate(article.date)}</span>
                </div>
            </div>
        </Link>
    );
}