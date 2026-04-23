import { create } from "zustand";
import { persist } from "zustand/middleware";

// Zustand store — favoritlarni localStorage'da saqlaymiz
export const useFavoritesStore = create(
  persist(
    (set, get) => ({
      favorites: [],
      toggle: (post) => {
        const exists = get().favorites.some((p) => p.id === post.id);
        set({
          favorites: exists
            ? get().favorites.filter((p) => p.id !== post.id)
            : [...get().favorites, post],
        });
      },
      isFavorite: (id) => get().favorites.some((p) => p.id === id),
      clear: () => set({ favorites: [] }),
    }),
    { name: "posts-favorites" }
  )
);

// Filter store — search query
export const useFilterStore = create((set) => ({
  search: "",
  setSearch: (search) => set({ search }),
}));
