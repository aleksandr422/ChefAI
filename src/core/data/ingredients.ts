import type { IngredientChip } from "../types";

export const DEFAULT_CHIPS: IngredientChip[] = [
  { id: "tomato", emoji: "🍅", label: "Помидор" },
  { id: "eggs", emoji: "🥚", label: "Яйца" },
  { id: "cheese", emoji: "🧀", label: "Сыр" },
  { id: "garlic", emoji: "🧄", label: "Чеснок" },
  { id: "basil", emoji: "🥬", label: "Базилик" },
  { id: "onion", emoji: "🧅", label: "Лук" },
];

export const CHIP_TO_INGREDIENT: Record<string, string> = {
  tomato: "помидор",
  eggs: "яйца",
  cheese: "сыр",
  garlic: "чеснок",
  basil: "базилик",
  onion: "лук",
};

export const DEFAULT_ACTIVE_CHIPS = ["tomato", "eggs", "cheese", "garlic", "basil", "onion"];
