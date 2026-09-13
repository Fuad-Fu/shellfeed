"use client";

import { useEffect } from "react";
import { useUserStateStore } from "@/stores/user-state-store";

export function WatchTracker({ id }: { id: string }) {
    const markAsWatched = useUserStateStore((state) => state.markAsWatched);
    const hasHydrated = useUserStateStore((state) => state._hasHydrated);

    useEffect(() => {
        if (hasHydrated) {
            markAsWatched(id);
        }
    }, [hasHydrated, id, markAsWatched]);

    return null; // This component renders nothing to the DOM
}