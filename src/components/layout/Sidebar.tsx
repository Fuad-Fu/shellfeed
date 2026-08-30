"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Zap, FileText, Newspaper, Video, type LucideIcon, Info, Home, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import { getCategoryCounts } from "@/lib/mock-data";
import { Suspense } from "react";
import { FeedSearch } from "../feed/feed-search";
import { CategoryCounts } from "@/lib/queries";

interface SidebarProps{
    counts: CategoryCounts
}

interface SidebarContentProps extends SidebarProps{
    onClick?: () => void;
}


interface NavItem {
    slug: "cves" | "writeups" | "news" | "videos";
    label: string;
    icon: LucideIcon;
}

const categories: NavItem[] = [
    { slug: "news", label: "News", icon: Newspaper },
    { slug: "cves", label: "CVEs", icon: Zap },
    { slug: "writeups", label: "Writeups", icon: FileText },
    { slug: "videos", label: "Videos", icon: Video },
];

export function SidebarContent({onClick, counts}: SidebarContentProps) {
    const pathname = usePathname();

    return (
        <div className="h-full flex flex-col justify-between p-4">
            <div className="flex flex-col gap-8">
                <div className="mt-10 flex border border-border bg-background/50 md:hidden">
                    <Link
                        href="/"
                        onClick={onClick}
                        className={cn(
                            "flex flex-1 items-center gap-1 py-3 text-[0.65rem] justify-center uppercase tracking-widest transition-colors border-r border-border",
                            pathname === "/" ? "text-primary" : "text-dim hover:text-foreground"
                        )}
                    >
                        <Home className="h-3.5 w-3.5" />
                        Home
                    </Link>
                    <Link
                        href="/about"
                        onClick={onClick}
                        className={cn(
                            "flex flex-1 items-center gap-1 py-3 text-[0.65rem] justify-center uppercase tracking-widest transition-colors border-r border-border",
                            pathname === "/about" ? "text-primary" : "text-dim hover:text-foreground"
                        )}
                    >
                        <Info className="h-3.5 w-3.5" />
                        About
                    </Link>
                    <Link
                        href="https://github.com" target="_blank" rel="noopener noreferrer"
                        onClick={onClick}
                        className={cn(
                            "flex flex-1 items-center gap-1 py-3 text-[0.65rem] justify-center uppercase tracking-widest transition-colors border-r border-border",
                            pathname === "/about" ? "text-primary" : "text-dim hover:text-foreground"
                        )}
                    >
                        <Info className="h-3.5 w-3.5" />
                        Github
                    </Link>
                </div>
                <div className="hidden md:flex flex-col gap-2">
                    <span className="text-[0.65rem] font-medium uppercase tracking-widest text-primary">
                        Search
                    </span>
                    <Suspense fallback={<div className="h-9 border border-border bg-background" />}>
                        <FeedSearch />
                    </Suspense>
                </div>

                <div className="flex flex-col gap-2">
                    <span className="text-[0.65rem] font-medium uppercase tracking-widest text-primary">
                        Categories
                    </span>
                    <div className="flex flex-col gap-1">
                        {categories.map((cat) => {
                            const isActive = pathname === `/category/${cat.slug}`;
                            const Icon = cat.icon;

                            return (
                                <Link
                                    key={cat.slug}
                                    href={`/category/${cat.slug}`}
                                    onClick={onClick}
                                    className={cn(
                                        "group flex items-center gap-3 px-3 py-2 text-xs font-medium transition-colors border",
                                        isActive
                                            ? "bg-primary-dim text-foreground border-primary"
                                            : "text-dim hover:bg-background hover:text-foreground hover:border-white/50"
                                    )}
                                >
                                    <Icon className={cn("h-3.5 w-3.5", isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")} />
                                    <span className="uppercase tracking-wide">{cat.label}</span>
                                    <span className={cn(
                                        "ml-auto border px-1.5 py-0.5 text-[0.6rem] group-hover:text-foreground",
                                        isActive ? "border-primary/20 text-foreground" : "border-border text-muted-foreground"
                                    )}>
                                        {counts[cat.slug]}
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-primary" />
                <span>
                    <span className="text-dim">$</span> shellfeed
                </span>
            </div>
        </div>
    );
}


export function Sidebar({counts}: SidebarProps) {
    return (
        <aside className="hidden w-70 shrink-0 border-x border-b bg-background md:block">
            <SidebarContent counts={counts}/>
        </aside>
    )
}