export type Theme = "light" | "dark";

export interface ChefSelection {
  presetId: string;
  name: string;
}

export type TabId = "home" | "products" | "recipes" | "cooking" | "favorites";

export type RecipeFilter = "all" | "healthier" | "cheaper" | "faster";

export interface StepCues {
  readiness?: string;
  warning?: string;
  heat?: string;
}

export interface RecipeStep {
  title: string;
  description: string;
  emoji: string;
  gradient: string;
  timer: number;
  cues?: StepCues;
}

export interface IngredientItem {
  name: string;
  amount: number | null;
  unit: string;
}

export interface Recipe {
  title: string;
  emoji: string;
  gradient: string;
  image: string;
  baseServings: number;
  ingredientsList: IngredientItem[];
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
