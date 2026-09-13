"use client";

import { usePathname } from "next/navigation";
import { useUserStateStore } from "@/stores/user-state-store";
import { cn } from "@/lib/utils";

export function UnreadToggle() {
    const pathname = usePathname();
    const showUnreadOnly = useUserStateStore((state) => state.showUnreadOnly);
    const setShowUnreadOnly = useUserStateStore((state) => state.setShowUnreadOnly);

    // Determine the label based on the current route
    const isVideoRoute = pathname.startsWith("/video");
    const label = isVideoRoute ? "Unwatched only" : "Unread only";

    return (
        <button
            onClick={() => setShowUnreadOnly(!showUnreadOnly)}
            className="flex items-center gap-2.5 group md:mr-5"
            aria-pressed={showUnreadOnly}
            title={`Toggle ${label.toLowerCase()} items only`}
        >
            {/* Label */}
            <span className={cn(
                "text-[0.65rem] font-bold uppercase tracking-widest transition-colors",
                showUnreadOnly ? "text-primary" : "text-dim group-hover:text-foreground"
            )}>
                {label}
            </span>

            {/* Switch Track (Pill shape, thick border) */}
            <span className={cn(
                "relative w-10 h-5 border-2 rounded-full flex items-center transition-colors duration-200",
                showUnreadOnly
                    ? "bg-primary/10 border-primary"
                    : "bg-background border-border group-hover:border-white/50"
            )}>
                {/* Switch Thumb (Circle with hard shadow) */}
                <span className={cn(
                    "block w-3.5 h-3.5 rounded-full transition-transform duration-200 ml-0.5 shadow-[1px_1px_0px_0px_rgba(0,0,0,0.5)]",
                    showUnreadOnly
                        ? "translate-x-4.5 bg-primary"
                        : "translate-x-0 bg-muted-foreground"
                )} />
            </span>
        </button>
    );
}