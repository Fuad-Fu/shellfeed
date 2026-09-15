"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Newspaper, Video, type LucideIcon, Info, Terminal, Filter, HomeIcon, FileCode, Pen, Search, PenBox, Book, Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";
import { Suspense } from "react";
import { FeedSearch } from "../home/feed-search";
import { NEWS_TAGS, WRITEUP_TAGS, VIDEO_TAGS } from "@/lib/types";



interface SidebarContentProps {
    onClick?: () => void;
}


interface NavItem {
    slug: "" | "writeup" | "news" | "video" | "saved"; // <-- Add 'saved'
    label: string;
    icon: LucideIcon;
}

// Update categories array
const categories: NavItem[] = [
    { slug: "", label: "Home", icon: HomeIcon },
    { slug: "news", label: "News", icon: Newspaper },
    { slug: "writeup", label: "Writeups", icon: FileCode },
    { slug: "video", label: "Videos", icon: Video },
    { slug: "saved", label: "Saved", icon: Bookmark }, // <-- Add this line
];

export function SidebarContent({ onClick }: SidebarContentProps) {
    const pathname = usePathname();
    const searchParams = useSearchParams();


    const isNewsRoute = pathname === "/news";
    const isWriteupRoute = pathname === "/writeup";
    const isVideoRoute = pathname === "/video" || pathname === "/videos";

    const activeTags = isNewsRoute
        ? NEWS_TAGS
        : isWriteupRoute
            ? WRITEUP_TAGS
            : isVideoRoute
                ? VIDEO_TAGS
                : [];

    const activeRoute = isNewsRoute
        ? "news"
        : isWriteupRoute
            ? "writeup"
            : isVideoRoute
                ? (pathname === "/videos" ? "videos" : "video")
                : "";

    const activeTag = searchParams.get("tag") || "All";

    // 2. Helper to preserve search query when changing tags
    const buildHref = (tag: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (tag === "All") {
            params.delete("tag");
        } else {
            params.set("tag", tag);
        }
        const queryString = params.toString();
        return `/${activeRoute}${queryString ? `?${queryString}` : ""}`;
    };

    return (
        <div className="h-full flex flex-col justify-between p-4">
            <div className="flex flex-col gap-8 overflow-y-auto pb-10 no-scrollbar">

                {/* Search */}
                <div className="hidden md:flex flex-col gap-2">
                    <span className="text-[0.65rem] font-medium uppercase tracking-widest text-primary ">
                        Search
                    </span>
                    <Suspense fallback={<div className="h-9 border border-border bg-background" />}>
                        <FeedSearch />
                    </Suspense>
                </div>

                {/* Explore */}
                <div className="mt-10 md:m-0 flex flex-col gap-2">
                    <span className="text-[0.65rem] font-medium uppercase tracking-widest text-primary">
                        Explore
                    </span>
                    <div className="flex flex-col gap-3">
                        {categories.map((cat) => {
                            const isActive = pathname === `/${cat.slug}`;
                            const Icon = cat.icon;

                            return (
                                <Link
                                    key={cat.slug}
                                    href={`/${cat.slug}`}
                                    onClick={onClick}
                                    className={cn(
                                        "group flex items-center gap-3 px-3 py-2 text-xs font-medium transition-colors border shadow-[2px_2px_0px_0px_#1a1a1a]",
                                        isActive
                                            ? "bg-primary-dim text-foreground border-primary shadow-[2px_2px_0px_0px_#00ff88]"
                                            : "text-dim hover:bg-background hover:text-foreground hover:border-white/50 hover:shadow-[2px_2px_0px_0px_#777777]"
                                    )}
                                >
                                    <Icon className={cn("h-3.5 w-3.5", isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")} />
                                    <span className="uppercase tracking-wide">{cat.label}</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* 3. Unified Filter Tags Block */}
                {activeTags.length > 0 && (
                    <div className="hidden mt-5 md:flex flex-col gap-2">
                        <span className="text-[0.65rem] font-medium uppercase tracking-widest text-primary flex items-center gap-2">
                            Filter
                        </span>
                        <div className="flex flex-wrap gap-2">
                            <Link
                                href={buildHref("All")}
                                className={cn(
                                    "border px-2 py-1 text-[0.65rem] font-medium uppercase tracking-wide transition-colors shadow-[2px_2px_0px_0px_#1a1a1a]",
                                    activeTag === "All"
                                        ? "bg-primary-dim text-foreground border-primary shadow-[2px_2px_0px_0px_#00ff88]"
                                        : "text-dim hover:bg-background hover:text-foreground hover:border-white/50 hover:shadow-[2px_2px_0px_0px_#777777]"
                                )}
                            >
                                All
                            </Link>
                            {activeTags.map((tag) => (
                                <Link
                                    key={tag}
                                    href={buildHref(tag)}
                                    className={cn(
                                        "border px-2 py-1 text-[0.65rem] font-medium uppercase tracking-wide transition-colors shadow-[2px_2px_0px_0px_#1a1a1a]",
                                        activeTag === tag
                                            ? "bg-primary-dim text-foreground border-primary shadow-[2px_2px_0px_0px_#00ff88]"
                                            : "text-dim hover:bg-background hover:text-foreground hover:border-white/50 hover:shadow-[2px_2px_0px_0px_#777777]"
                                    )}
                                >
                                    {tag}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {/* Mobile Links (Styled like Explore) */}
                <div className="flex flex-col gap-2 md:hidden">
                    <span className="text-[0.65rem] font-medium uppercase tracking-widest text-primary">
                        Info
                    </span>
                    <div className="flex flex-col gap-3">
                        <Link
                            href="/about"
                            onClick={onClick}
                            className={cn(
                                "group flex items-center gap-3 px-3 py-2 text-xs font-medium transition-colors border shadow-[2px_2px_0px_0px_#1a1a1a]",
                                pathname === "/about"
                                    ? "bg-primary-dim text-foreground border-primary shadow-[2px_2px_0px_0px_#00ff88]"
                                    : "text-dim hover:bg-background hover:text-foreground hover:border-white/50 hover:shadow-[2px_2px_0px_0px_#777777]"
                            )}
                        >
                            <Book className={cn("h-4 w-4", pathname === "/about" ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                            <span className="uppercase tracking-wide">About</span>
                        </Link>
                        <Link
                            href="https://github.com/Fuad-fu"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={onClick}
                            className="group flex items-center gap-3 px-3 py-2 text-xs font-medium transition-colors border shadow-[2px_2px_0px_0px_#1a1a1a] text-dim hover:bg-background hover:text-foreground hover:border-white/50 hover:shadow-[2px_2px_0px_0px_#777777]"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentcolor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-github">
                                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37.0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44.0 0020 4.77 5.07 5.07.0 0019.91 1S18.73.65 16 2.48a13.38 13.38.0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07.0 005 4.77 5.44 5.44.0 003.5 8.55c0 5.42 3.3 6.61 6.44 7A3.37 3.37.0 009 18.13V22"></path>
                            </svg>
                            <span className="uppercase tracking-wide">GitHub</span>
                        </Link>
                    </div>
                </div>
            </div>

            {(pathname === "/") && <div className="mt-auto border-2 border-border bg-card p-3 shadow-[3px_3px_0px_0px_#1a1a1a]">
                <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.6rem] uppercase tracking-widest text-foreground"> sys_status</span>
                    <span className="font-mono text-[0.6rem] font-bold uppercase tracking-widest text-primary flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 bg-primary animate-pulse"></span> online
                    </span>
                </div>
            </div>}
        </div>
    );
}

export function Sidebar() {
    return (
        <aside className="hidden w-70 shrink-0 border-x border-b bg-background md:block shadow-[-5px_5px_0px_0px_#1a1a1a] ">
            <SidebarContent />
        </aside>
    );
}