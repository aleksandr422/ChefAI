import { create } from "zustand";
import type { ChatMessage, RecipeFilter, TabId, Theme } from "../types";
import { CHIP_TO_INGREDIENT, DEFAULT_ACTIVE_CHIPS } from "../data/ingredients";
import { storage } from "./storage";

const KEY_THEME = "chefai_theme";
const KEY_FAVORITES = "chefai_favorites";
const KEY_CHIPS = "chefai_chips";

function loadTheme(): Theme {
  const saved = storage.getItem(KEY_THEME);
  if (saved === "dark" || saved === "light") return saved;
  if (typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
}

function loadFavorites(): string[] {
  const raw = storage.getItem(KEY_FAVORITES);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function loadChips(): string[] {
  const raw = storage.getItem(KEY_CHIPS);
  if (!raw) return DEFAULT_ACTIVE_CHIPS;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : DEFAULT_ACTIVE_CHIPS;
  } catch {
    return DEFAULT_ACTIVE_CHIPS;
  }
}

interface AppState {
  theme: Theme;
  currentTab: TabId;
  chatOpen: boolean;
  currentRecipeTitle: string | null;
  recipeFilter: RecipeFilter;

  activeChipIds: string[];
  freeTextIngredients: string;

  favorites: string[];

  chatMessages: ChatMessage[];
  chatLoading: boolean;

  setTheme: (t: Theme) => void;
  toggleTheme: () => void;

  goTo: (tab: TabId) => void;
  openChat: () => void;
  closeChat: () => void;

  setCurrentRecipe: (title: string | null) => void;
  setRecipeFilter: (f: RecipeFilter) => void;

  toggleChip: (chipId: string) => void;
  setFreeText: (text: string) => void;

  toggleFavorite: (title: string) => void;
  isFavorite: (title: string) => boolean;

  appendChatMessage: (m: ChatMessage) => void;
  setChatLoading: (v: boolean) => void;
  clearChat: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  theme: loadTheme(),
  currentTab: "home",
  chatOpen: false,
  currentRecipeTitle: null,
  recipeFilter: "all",

  activeChipIds: loadChips(),
  freeTextIngredients: "",

  favorites: loadFavorites(),

  chatMessages: [],
  chatLoading: false,

  setTheme: (t) => {
    storage.setItem(KEY_THEME, t);
    set({ theme: t });
  },
  toggleTheme: () => {
    const next: Theme = get().theme === "dark" ? "light" : "dark";
    storage.setItem(KEY_THEME, next);
    set({ theme: next });
  },

  goTo: (tab) => set({ currentTab: tab }),
  openChat: () => set({ chatOpen: true }),
  closeChat: () => set({ chatOpen: false }),

  setCurrentRecipe: (title) => set({ currentRecipeTitle: title }),
  setRecipeFilter: (f) => set({ recipeFilter: f }),

  toggleChip: (chipId) => {
    const ids = get().activeChipIds;
    const next = ids.includes(chipId) ? ids.filter((x) => x !== chipId) : [...ids, chipId];
    storage.setItem(KEY_CHIPS, JSON.stringify(next));
    set({ activeChipIds: next });
  },
  setFreeText: (text) => set({ freeTextIngredients: text }),

  toggleFavorite: (title) => {
    const fav = get().favorites;
    const next = fav.includes(title) ? fav.filter((x) => x !== title) : [...fav, title];
    storage.setItem(KEY_FAVORITES, JSON.stringify(next));
    set({ favorites: next });
  },
  isFavorite: (title) => get().favorites.includes(title),

  appendChatMessage: (m) => set({ chatMessages: [...get().chatMessages, m] }),
  setChatLoading: (v) => set({ chatLoading: v }),
  clearChat: () => set({ chatMessages: [] }),
}));

export function selectUserIngredients(state: AppState): string[] {
  const fromChips = state.activeChipIds
    .map((id) => CHIP_TO_INGREDIENT[id])
    .filter((x): x is string => Boolean(x));
  const fromText = state.freeTextIngredients
    .split(/[,\n]/)
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  return Array.from(new Set([...fromChips, ...fromText]));
}
