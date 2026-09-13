import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface UserStateStore {
    favorites: string[];
    read: string[];
    watched: string[];
    hidden: string[];

    toggleFavorite: (id: string) => void;
    markAsRead: (id: string) => void;
    markAsWatched: (id: string) => void;
    toggleHidden: (id: string) => void;

    isFavorite: (id: string) => boolean;
    isRead: (id: string) => boolean;
    isWatched: (id: string) => boolean;
    isHidden: (id: string) => boolean;

    // --- ADD THESE ---
    showUnreadOnly: boolean;
    setShowUnreadOnly: (show: boolean) => void;

    _hasHydrated: boolean;
    setHasHydrated: (state: boolean) => void;
}

export const useUserStateStore = create<UserStateStore>()(
    persist(
        (set, get) => ({
            favorites: [],
            read: [],
            watched: [],
            hidden: [],

            toggleFavorite: (id) =>
                set((state) => ({
                    favorites: state.favorites.includes(id)
                        ? state.favorites.filter((favId) => favId !== id)
                        : [...state.favorites, id],
                })),

            markAsRead: (id) =>
                set((state) => ({
                    read: state.read.includes(id) ? state.read : [...state.read, id],
                })),

            markAsWatched: (id) =>
                set((state) => ({
                    watched: state.watched.includes(id) ? state.watched : [...state.watched, id],
                })),

            toggleHidden: (id) =>
                set((state) => ({
                    hidden: state.hidden.includes(id)
                        ? state.hidden.filter((hiddenId) => hiddenId !== id)
                        : [...state.hidden, id],
                })),

            isFavorite: (id) => get().favorites.includes(id),
            isRead: (id) => get().read.includes(id),
            isWatched: (id) => get().watched.includes(id),
            isHidden: (id) => get().hidden.includes(id),

            // --- ADD THESE ---
            showUnreadOnly: false,
            setShowUnreadOnly: (show) => set({ showUnreadOnly: show }),

            _hasHydrated: false,
            setHasHydrated: (state) => set({ _hasHydrated: state }),
        }),
        {
            name: "shellfeed-user-state",
            storage: createJSONStorage(() => localStorage),
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true);
            },
        }
    )
);