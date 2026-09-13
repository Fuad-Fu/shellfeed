"use client";

import { Bookmark } from "lucide-react";
import { useUserStateStore } from "@/stores/user-state-store";
import { cn } from "@/lib/utils";

// 1. Add 'type' to the props interface
interface SaveButtonProps {
    id: string;
    type: "news" | "writeup" | "video";
}

export function SaveButton({ id, type }: SaveButtonProps) {
    const isFavorite = useUserStateStore((state) => state.isFavorite(id));
    const toggleFavorite = useUserStateStore((state) => state.toggleFavorite);
    const hasHydrated = useUserStateStore((state) => state._hasHydrated);

    const isActive = hasHydrated && isFavorite;

    return (
        <button
            onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                // 2. Pass 'type' to the toggleFavorite action
                toggleFavorite(id, type);
            }}
            className={cn(
                "p-1 border-2 transition-all",
                isActive
                    ? "border-primary bg-primary text-black"
                    : "border-border bg-background text-dim hover:text-primary hover:border-primary"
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