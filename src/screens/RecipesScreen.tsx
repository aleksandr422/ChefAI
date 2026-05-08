import { useMemo } from "react";
import { RECIPES } from "@core/data/recipes";
import { useIngredients } from "@core/hooks/useIngredients";
import { useFavorites } from "@core/hooks/useFavorites";
import { useNavigation } from "@core/hooks/useNavigation";
import { useAppStore } from "@core/store/useAppStore";
import { computeMatch } from "@core/utils/match";
import { FilterBar } from "@/components/recipe/FilterBar";
import { RecipeCard } from "@/components/recipe/RecipeCard";

function parseMinutes(time: string): number {
  const m = time.match(/(\d+)/);
  return m ? parseInt(m[1] ?? "0", 10) : 0;
}

function isHealthier(kcal: string): boolean {
  const m = kcal.match(/(\d+)/);
  return m ? parseInt(m[1] ?? "0", 10) <= 280 : false;
}

function isCheaper(extraLen: number, missingLen: number): boolean {
  return extraLen + missingLen <= 1;
}

export function RecipesScreen() {
  const { userIngredients } = useIngredients();
  const { favorites, toggleFavorite } = useFavorites();
  const { goTo } = useNavigation();

  const recipeFilter = useAppStore((s) => s.recipeFilter);
  const setRecipeFilter = useAppStore((s) => s.setRecipeFilter);
  const setCurrentRecipe = useAppStore((s) => s.setCurrentRecipe);

  const sorted = useMemo(() => {
    const enriched = RECIPES.map((r) => ({ recipe: r, match: computeMatch(r, userIngredients) }));
    const filtered = enriched.filter(({ recipe, match }) => {
      switch (recipeFilter) {
        case "healthier":
          return isHealthier(recipe.kcal);
        case "cheaper":
          return isCheaper(recipe.extra.length, match.missing.length);
        case "faster":
          return parseMinutes(recipe.time) <= 15;
        default:
          return true;
      }
    });
    filtered.sort((a, b) => b.match.matchPct - a.match.matchPct);
    return filtered;
  }, [recipeFilter, userIngredients]);

  return (
    <section className="screen" data-screen="recipes" aria-label="Recipes">
      <div className="screen-content top">
        <header className="recipes-header">
          <div>
            <h2 className="recipes-title">Рецепты для тебя</h2>
            <p className="recipes-subtitle">
              {sorted.length} идей из твоих продуктов
            </p>
          </div>
          <div className="recipes-actions">
            <button
              className="icon-btn"
              type="button"
              aria-label="Open favorites"
              onClick={() => goTo("favorites")}
            >
              <span className="ico" aria-hidden="true">❤️</span>
              {favorites.length > 0 && <span className="badge">{favorites.length}</span>}
            </button>
            <button
              className="icon-btn"
              type="button"
              aria-label="Open shopping list"
              onClick={() => goTo("list")}
            >
              <span className="ico" aria-hidden="true">🛒</span>
            </button>
          </div>
        </header>

        <FilterBar active={recipeFilter} onChange={setRecipeFilter} />

        <div className="recipes-list">
          {sorted.map(({ recipe, match }, idx) => (
            <RecipeCard
              key={recipe.title}
              recipe={recipe}
              match={match}
              index={idx}
              isFavorite={favorites.includes(recipe.title)}
              onToggleFavorite={() => toggleFavorite(recipe.title)}
              onSelect={() => {
                setCurrentRecipe(recipe.title);
                goTo("cooking");
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
