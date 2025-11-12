import { useAuthStore } from "./useAuthStore";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useOnboardingStore } from "./useOnboardingStore";

interface FavoritesStore {
  favorites: string[];
  toggleFavorite: (companyId: string) => Promise<void>;
  loadFavoritesFromUser: () => void;
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      favorites: [],

      toggleFavorite: async (companyId) => {
        const { favorites } = get();
        const { updateUser } = useOnboardingStore.getState();
        const { user } = useAuthStore.getState();

        if (!user) return;

        const exists = favorites.includes(companyId);
        const updatedFavorites = exists
          ? favorites.filter((id) => id !== companyId)
          : [...favorites, companyId];

        set({ favorites: updatedFavorites });

        await updateUser({
          ...user,
          savedCompanies: updatedFavorites,
        });
      },

      loadFavoritesFromUser: () => {
        const { user } = useAuthStore.getState();
        if (user?.savedCompanies) {
          set({ favorites: user.savedCompanies });
        }
      },
    }),
    { name: "favorites-storage" }
  )
);
