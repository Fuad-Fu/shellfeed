import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";


export interface FavoriteItem {
    id: string;
    type: "news" | "writeup" | "video";
}

export interface UserStateStore {
    favorites: FavoriteItem[]; 
    read: string[];
    watched: string[];
    hidden: string[];

    
    toggleFavorite: (id: string, type: "news" | "writeup" | "video") => void;
    markAsRead: (id: string) => void;
    markAsWatched: (id: string) => void;
    toggleHidden: (id: string) => void;

    isFavorite: (id: string) => boolean;
    isRead: (id: string) => boolean;
    isWatched: (id: string) => boolean;
    isHidden: (id: string) => boolean;

    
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

            toggleFavorite: (id, type) =>
                set((state) => {
                    
                    const exists = state.favorites.some((fav) => fav.id === id);
                    if (exists) {
                        
                        return { favorites: state.favorites.filter((fav) => fav.id !== id) };
                    }
                    
                    return { favorites: [...state.favorites, { id, type }] };
                }),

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

            
            isFavorite: (id) => get().favorites.some((fav) => fav.id === id),
            isRead: (id) => get().read.includes(id),
            isWatched: (id) => get().watched.includes(id),
            isHidden: (id) => get().hidden.includes(id),

            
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