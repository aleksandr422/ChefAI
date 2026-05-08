import { useAppStore } from "../store/useAppStore";

export function useFavorites() {
  const favorites = useAppStore((s) => s.favorites);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  return {
    favorites,
    toggleFavorite,
    isFavorite: (title: string) => favorites.includes(title),
    count: favorites.length,
  };
}
