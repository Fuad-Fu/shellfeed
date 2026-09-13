"use client";

import { X } from "lucide-react";
import { useUserStateStore } from "@/stores/user-state-store";

export function DismissButton({ id }: { id: string }) {
    const toggleHidden = useUserStateStore((state) => state.toggleHidden);

    return (
        <button
            onClick={(e) => {
                e.preventDefault(); // Prevent the Link from opening the article
                e.stopPropagation();
                toggleHidden(id); // Add to hidden array
            }}
            className="p-1 border-2 border-border bg-background/80 text-dim backdrop-blur-sm transition-all hover:text-destructive hover:border-destructive"
            aria-label="Dismiss article"
            title="Dismiss (Hide from feed)"
        >
            <X className="h-3.5 w-3.5" />
        </button>
    );
}