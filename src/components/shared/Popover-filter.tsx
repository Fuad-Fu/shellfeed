"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Filter, ChevronDown } from "lucide-react";

interface MobileTagFilterProps {
    tags: readonly string[];
    basePath: string;
}

export function MobileTagFilter({ tags, basePath }: MobileTagFilterProps) {
    const searchParams = useSearchParams();
    const [isOpen, setIsOpen] = useState(false);

    const activeTag = searchParams.get("tag") || "All";

    // Helper to preserve search query when changing tags
    const buildHref = (tag: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (tag === "All") {
            params.delete("tag");
        } else {
            params.set("tag", tag);
        }
        const queryString = params.toString();
        return `${basePath}${queryString ? `?${queryString}` : ""}`;
    };

    // Split tags: show top 3 inline, hide the rest in the popover
    const topTags = tags.slice(0, 3);
    const restTags = tags.slice(3);

    return (
        <div className="md:hidden mb-6 px-2.5 sticky top-0 z-20 border-b border-border py-4 bg-background/95 backdrop-blur-sm">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-dim shrink-0 pr-2 border-r border-border">
                    <Filter className="h-3 w-3 text-primary" /> Filter:
                </span>

                <Link
                    href={buildHref("All")}
                    className={cn(
                        "shrink-0 border px-2 py-1 text-[0.65rem] font-bold uppercase tracking-wide transition-colors",
                        activeTag === "All" ? "bg-primary-dim text-foreground border-primary" : "text-dim border-border hover:text-foreground"
                    )}
                >
                    All
                </Link>

                {topTags.map((tag) => (
                    <Link
                        key={tag}
                        href={buildHref(tag)}
                        className={cn(
                            "shrink-0 border px-2 py-1 text-[0.65rem] font-bold uppercase tracking-wide transition-colors",
                            activeTag === tag ? "bg-primary-dim text-foreground border-primary" : "text-dim border-border hover:text-foreground"
                        )}
                    >
                        {tag}
                    </Link>
                ))}

                {restTags.length > 0 && (
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="shrink-0 ml-auto border border-border bg-card px-2 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-dim flex items-center gap-1 shadow-[2px_2px_0px_0px_#1a1a1a] active:translate-x-0 active:translate-y-0 active:shadow-none transition-all"
                    >
                        {restTags.length} MORE <ChevronDown className={cn("h-3 w-3 transition-transform", isOpen && "rotate-180")} />
                    </button>
                )}
            </div>

            {/* Expandable Popover Panel */}
            {isOpen && (
                <div className="mt-3 border-2 border-border bg-card p-3 shadow-[4px_4px_0px_0px_#1a1a1a]">
                    <div className="flex flex-wrap gap-2">
                        {restTags.map((tag) => (
                            <Link
                                key={tag}
                                href={buildHref(tag)}
                                onClick={() => setIsOpen(false)} // Close popover on click
                                className={cn(
                                    "border px-2 py-1 text-[0.65rem] font-bold uppercase tracking-wide transition-colors",
                                    activeTag === tag ? "bg-primary-dim text-foreground border-primary" : "text-dim border-border hover:text-foreground hover:border-white/50"
                                )}
                            >
                                {tag}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}