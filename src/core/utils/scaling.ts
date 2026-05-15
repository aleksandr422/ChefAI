import type { IngredientItem } from "../types";

function roundForUnit(value: number, unit: string): number {
  if (unit === "г" || unit === "мл") {
    return Math.round(value / 5) * 5;
  }
  // шт, зуб., ст.л., ч.л. — nearest 0.5
  return Math.round(value * 2) / 2;
}

function formatAmount(value: number): string {
  if (value % 1 === 0) return String(value);
  return value.toFixed(1);
}

export function scaleIngredient(
  item: IngredientItem,
  baseServings: number,
  currentServings: number,
): string {
  if (item.amount === null) return item.unit;
  const raw = (item.amount / baseServings) * currentServings;
  const rounded = roundForUnit(Math.max(raw, 0), item.unit);
  return `${formatAmount(rounded)} ${item.unit}`;
}
