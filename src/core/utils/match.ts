import type { MatchResult, Recipe } from "../types";

function uniq<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}

export function computeMatch(recipe: Recipe, userIngredients: string[]): MatchResult {
  const used = recipe.ingredients.filter((i) => userIngredients.includes(i));
  const missingFromIngredients = recipe.ingredients.filter(
    (i) => !userIngredients.includes(i),
  );
  const missing = uniq([...missingFromIngredients, ...recipe.extra]);
  const total = used.length + missing.length;
  const matchPct = total === 0 ? 0 : Math.round((used.length / total) * 100);
  return { used, missing, total, matchPct };
}

export function badgeText(match: MatchResult): string {
  if (match.missing.length === 0) return "✨ Идеально подходит!";
  return `✓ ${match.used.length} из ${match.total} ингредиентов`;
}
