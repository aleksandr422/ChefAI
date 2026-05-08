export type Theme = "light" | "dark";

export type TabId = "home" | "products" | "recipes" | "cooking" | "favorites" | "list";

export type RecipeFilter = "all" | "healthier" | "cheaper" | "faster";

export interface RecipeStep {
  title: string;
  description: string;
  emoji: string;
  gradient: string;
  timer: number;
}

export interface Recipe {
  title: string;
  emoji: string;
  gradient: string;
  time: string;
  kcal: string;
  difficulty: string;
  ingredients: string[];
  extra: string[];
  tags: string[];
  steps: RecipeStep[];
}

export interface MatchResult {
  used: string[];
  missing: string[];
  total: number;
  matchPct: number;
}

export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: number;
}

export interface IngredientChip {
  id: string;
  emoji: string;
  label: string;
}
