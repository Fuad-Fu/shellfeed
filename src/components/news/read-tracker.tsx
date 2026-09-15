"use client";

import { useEffect } from "react";
import { useUserStateStore } from "@/stores/user-state-store";

export function ReadTracker({ id }: { id: string }) {
    const markAsRead = useUserStateStore((state) => state.markAsRead);
    const hasHydrated = useUserStateStore((state) => state._hasHydrated);

    useEffect(() => {
        if (hasHydrated) {
            markAsRead(id);
        }
    }, [hasHydrated, id, markAsRead]);

    return null; // Renders nothing, just tracks state
}