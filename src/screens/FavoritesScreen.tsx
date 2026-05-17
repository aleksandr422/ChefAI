import { RECIPES } from "@core/data/recipes";
import { useFavorites } from "@core/hooks/useFavorites";
import { useIngredients } from "@core/hooks/useIngredients";
import { useNavigation } from "@core/hooks/useNavigation";
import { useAppStore } from "@core/store/useAppStore";
import { computeMatch } from "@core/utils/match";
import { RecipeCard } from "@/components/recipe/RecipeCard";


export function FavoritesScreen() {
  const { favorites, toggleFavorite } = useFavorites();
  const { userIngredients } = useIngredients();
  const { goTo } = useNavigation();
  const setCurrentRecipe = useAppStore((s) => s.setCurrentRecipe);
  const showToast = useAppStore((s) => s.showToast);

  const items = RECIPES.filter((r) => favorites.includes(r.title));

  return (
    <section className="screen" data-screen="favorites" aria-label="Favorites">
      <div className="screen-content top">
        <h2 className="h2">Избранное</h2>
        <p className="sub">
          {items.length === 0
            ? "Пока пусто. Сохраняй понравившиеся рецепты сердечком."
            : `${items.length} ${items.length === 1 ? "сохранённый рецепт" : "сохранённых рецептов"}`}
        </p>

        {items.length === 0 ? (
          <button className="cta" type="button" onClick={() => goTo("recipes")}>
            Открыть рецепты
          </button>
        ) : (
          <div className="recipes-list">
            {items.map((r, idx) => (
              <RecipeCard
                key={r.title}
                recipe={r}
                match={computeMatch(r, userIngredients)}
                index={idx}
                isFavorite
                onToggleFavorite={() => {
                  toggleFavorite(r.title);
                  showToast("Удалено из избранного");
                }}
                onSelect={() => {
                  setCurrentRecipe(r.title);
                  goTo("cooking");
                }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
