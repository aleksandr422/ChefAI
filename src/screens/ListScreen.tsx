import { RECIPES } from "@core/data/recipes";
import { useFavorites } from "@core/hooks/useFavorites";
import { useIngredients } from "@core/hooks/useIngredients";

export function ListScreen() {
  const { favorites } = useFavorites();
  const { userIngredients } = useIngredients();

  const need = new Set<string>();
  for (const r of RECIPES) {
    if (!favorites.includes(r.title)) continue;
    for (const ing of r.ingredients) {
      if (!userIngredients.includes(ing)) need.add(ing);
    }
    for (const x of r.extra) need.add(x);
  }
  const items = Array.from(need);

  return (
    <section className="screen" data-screen="list" aria-label="Shopping list">
      <div className="screen-content top">
        <h2 className="h2">Список покупок</h2>
        <p className="sub">
          {items.length === 0
            ? "Список пуст. Сохрани несколько рецептов в избранное — соберём список того, чего не хватает."
            : `Не хватает ${items.length} ${items.length === 1 ? "продукта" : "продуктов"} для сохранённых рецептов.`}
        </p>

        {items.length > 0 && (
          <div className="card">
            <div className="pill-row">
              {items.map((i) => (
                <span key={i} className="pill missing">{i}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
