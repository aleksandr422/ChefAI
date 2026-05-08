import { DEFAULT_CHIPS } from "@core/data/ingredients";
import { useIngredients } from "@core/hooks/useIngredients";
import { useNavigation } from "@core/hooks/useNavigation";

export function ProductsScreen() {
  const { activeChipIds, freeText, toggleChip, setFreeText } = useIngredients();
  const { goTo } = useNavigation();

  return (
    <section className="screen" data-screen="products" aria-label="Products">
      <div className="screen-content top">
        <h2 className="h2">Что есть дома?</h2>
        <p className="sub">Введи ингредиенты вручную или сфотографируй продукты.</p>

        <div className="card">
          <textarea
            className="ingredients"
            placeholder="Например: яйца, сыр, паста, помидоры..."
            aria-label="Ingredients input"
            value={freeText}
            onChange={(e) => setFreeText(e.target.value)}
          />

          <button className="camera" type="button">
            📸&nbsp;Сфотографировать продукты
          </button>

          <div className="chips" aria-label="Ingredient tags">
            {DEFAULT_CHIPS.map((c) => {
              const active = activeChipIds.includes(c.id);
              return (
                <div
                  key={c.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={active}
                  className={`chip${active ? " is-active" : ""}`}
                  onClick={() => toggleChip(c.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleChip(c.id);
                    }
                  }}
                >
                  {c.emoji}&nbsp;{c.label}
                </div>
              );
            })}
          </div>
        </div>

        <button className="cta find" type="button" onClick={() => goTo("recipes")}>
          Найти рецепты
        </button>
      </div>
    </section>
  );
}
