"use client";

import { Bookmark } from "lucide-react";
import { useUserStateStore } from "@/stores/user-state-store";
import { cn } from "@/lib/utils";

export function SaveButton({ id }: { id: string }) {
    // 1. Access the Zustand store
    const isFavorite = useUserStateStore((state) => state.isFavorite(id));
    const toggleFavorite = useUserStateStore((state) => state.toggleFavorite);
    const hasHydrated = useUserStateStore((state) => state._hasHydrated);
    const isActive = hasHydrated && isFavorite;

    return (
        <button
            onClick={(e) => {
                e.preventDefault(); // Prevents the Link from navigating to the article
                e.stopPropagation();
                toggleFavorite(id);
            }}
            className={cn(
                "p-1 border-2 transition-all",
                isActive
                    ? "border-primary bg-primary text-black" // Active state (Solid Green)
                    : "border-border bg-background text-dim hover:text-primary hover:border-primary" // Inactive state
            )}
            aria-label="Save to favorites"
        >
            <Bookmark
                className="h-3.5 w-3.5"
                fill={isActive ? "currentColor" : "none"}
            />
        </button>
    );
}