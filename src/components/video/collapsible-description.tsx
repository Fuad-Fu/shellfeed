"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function CollapsibleDescription({ description }: { description?: string | null }) {
    const [isOpen, setIsOpen] = useState(false);

    if (!description) {
        return (
            <div className="border-l-2 border-border pl-4">
                <h3 className="mb-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Description</h3>
                <p className="text-sm leading-relaxed text-dim italic">No description available.</p>
            </div>
        );
    }

    return (
        <div className="border-l-2 border-border pl-4">
            <h3 className="mb-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Description</h3>

            {/* 
        Use line-clamp-3 when closed to truncate the text. 
        Remove the clamp when open to reveal the full text. 
      */}
            <p
                className={cn(
                    "text-sm leading-relaxed text-dim whitespace-pre-line transition-all duration-300",
                    !isOpen && "line-clamp-3"
                )}
            >
                {description}
            </p>

            {/* The Neubrutalist Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="mt-2 flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-primary hover:underline"
            >
                {isOpen ? "Show Less" : "Show More"}
                <ChevronDown className={cn("h-3 w-3 transition-transform duration-300", isOpen && "rotate-180")} />
            </button>
        </div>
    );
}