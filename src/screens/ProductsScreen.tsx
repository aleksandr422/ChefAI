import { useState, useMemo, useRef, useEffect } from "react";
import { ALL_INGREDIENTS, CATEGORIES } from "@core/data/ingredients";
import type { CategoryId } from "@core/data/ingredients";
import { useIngredients } from "@core/hooks/useIngredients";
import { useNavigation } from "@core/hooks/useNavigation";

const FRIDGE_KEY = "chefai_myFridge";

function plural(n: number) {
  if (n === 1) return "продукт";
  if (n >= 2 && n <= 4) return "продукта";
  return "продуктов";
}

export function ProductsScreen() {
  const {
    activeChipIds,
    customIngredients,
    toggleChip,
    setActiveChips,
    addCustomIngredient,
  } = useIngredients();
  const { goTo } = useNavigation();

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);
  const catTabsRef = useRef<HTMLDivElement>(null);

  const showToast = (msg: string) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast(msg);
    toastTimer.current = window.setTimeout(() => setToast(null), 2200);
  };

  useEffect(() => () => { if (toastTimer.current) window.clearTimeout(toastTimer.current); }, []);

  // Merge built-in + custom ingredients
  const allItems = useMemo(() => [
    ...ALL_INGREDIENTS,
    ...customIngredients.map((name) => ({
      id: name.toLowerCase(),
      emoji: "✏️",
      name,
      category: "custom" as const,
    })),
  ], [customIngredients]);

  // Categories to show (add "Свои" tab only when there are custom items)
  const visibleCategories = useMemo(() => {
    if (customIngredients.length === 0) return CATEGORIES;
    return [...CATEGORIES, { id: "custom" as CategoryId, emoji: "✏️", label: "Свои" }];
  }, [customIngredients]);

  // Filtered grid items
  const filtered = useMemo(() => {
    const byCat =
      activeCategory === "all"
        ? allItems
        : allItems.filter((i) => i.category === activeCategory);
    const q = query.trim().toLowerCase();
    if (!q) return byCat;
    return byCat.filter((i) => i.name.toLowerCase().includes(q));
  }, [allItems, activeCategory, query]);

  // Selected items for the top bar
  const selectedItems = useMemo(
    () =>
      activeChipIds.map(
        (id) =>
          allItems.find((i) => i.id === id) ?? {
            id,
            emoji: "✏️",
            name: id.charAt(0).toUpperCase() + id.slice(1),
            category: "custom" as const,
          },
      ),
    [activeChipIds, allItems],
  );

  const saveFridge = () => {
    localStorage.setItem(FRIDGE_KEY, JSON.stringify(activeChipIds));
    showToast("Сохранено в Мой холодильник ✓");
  };

  const loadFridge = () => {
    const saved = localStorage.getItem(FRIDGE_KEY);
    if (!saved) {
      showToast("Холодильник пуст — сначала сохрани набор");
      return;
    }
    try {
      const ids = JSON.parse(saved) as string[];
      if (Array.isArray(ids)) {
        setActiveChips(ids);
        showToast(`Загружено ${ids.length} ${plural(ids.length)}`);
      }
    } catch {
      showToast("Не удалось загрузить холодильник");
    }
  };

  const handleAddCustom = () => {
    const name = query.trim();
    if (!name) return;
    addCustomIngredient(name);
    const id = name.toLowerCase();
    if (!activeChipIds.includes(id)) toggleChip(id);
    setQuery("");
    showToast(`«${name}» добавлен`);
  };

  const count = activeChipIds.length;
  const noResults = filtered.length === 0 && query.trim().length > 0;

  return (
    <section className="screen" data-screen="products" aria-label="Products">
      <div className="screen-content top">
        <h2 className="h2">Что есть дома?</h2>
        <p className="sub">Выбери продукты или сфотографируй холодильник</p>

        {/* ── Search bar ── */}
        <div className="prod-search-wrap">
          <span className="prod-search-icon" aria-hidden="true">🔍</span>
          <input
            className="prod-search"
            type="text"
            placeholder="Поиск продукта..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Поиск ингредиентов"
          />
          {query && (
            <button
              className="prod-search-clear"
              type="button"
              aria-label="Очистить поиск"
              onClick={() => setQuery("")}
            >
              ✕
            </button>
          )}
        </div>

        {/* ── Quick actions ── */}
        <div className="prod-actions">
          <button className="camera prod-action" type="button">
            📸&nbsp;Сфотографировать
          </button>
          <button className="prod-fridge" type="button" onClick={loadFridge}>
            🥶&nbsp;Мой холодильник
          </button>
        </div>

        {/* ── Selected bar ── */}
        <div className="sel-bar">
          <span className="sel-label">
            {count === 0 ? "Ничего не выбрано" : `Выбрано: ${count} ${plural(count)}`}
          </span>
          {count > 0 && (
            <>
              <div className="sel-chips">
                {selectedItems.map((item) => (
                  <button
                    key={item.id}
                    className="sel-chip"
                    type="button"
                    aria-label={`Убрать ${item.name}`}
                    onClick={() => toggleChip(item.id)}
                    onContextMenu={(e) => { e.preventDefault(); saveFridge(); }}
                  >
                    {item.emoji}&nbsp;{item.name}&nbsp;<span className="sel-x">✕</span>
                  </button>
                ))}
              </div>
              <button
                className="sel-save"
                type="button"
                title="Сохранить в Мой холодильник"
                aria-label="Сохранить в Мой холодильник"
                onClick={saveFridge}
              >
                💾
              </button>
            </>
          )}
        </div>

        {/* ── Category tabs ── */}
        <div className="cat-tabs" ref={catTabsRef} role="tablist" aria-label="Категории">
          {visibleCategories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              type="button"
              className={`cat-tab${activeCategory === cat.id ? " is-active" : ""}`}
              aria-selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.emoji}&nbsp;{cat.label}
            </button>
          ))}
        </div>

        {/* ── Ingredients grid ── */}
        {noResults ? (
          <div className="prod-empty">
            <p className="prod-empty-text">
              Не нашёл «{query.trim()}». Попробуй другой запрос или добавь вручную.
            </p>
            <button className="prod-add-custom" type="button" onClick={handleAddCustom}>
              + Добавить «{query.trim()}»
            </button>
          </div>
        ) : (
          <div className="ing-grid" key={activeCategory} aria-label="Ингредиенты">
            {filtered.map((item) => {
              const active = activeChipIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="checkbox"
                  aria-checked={active}
                  className={`ing-chip${active ? " is-active" : ""}`}
                  onClick={() => toggleChip(item.id)}
                >
                  <span className="ing-chip-emoji" aria-hidden="true">{item.emoji}</span>
                  <span className="ing-chip-name">{item.name}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* ── Find button ── */}
        <button
          className="cta find"
          type="button"
          disabled={count === 0}
          onClick={() => count > 0 && goTo("recipes")}
          aria-disabled={count === 0}
        >
          {count === 0 ? "Найти рецепты" : `Найти рецепты (${count})`}
        </button>

        {/* ── Toast ── */}
        {toast && (
          <div className="prod-toast" role="status" aria-live="polite">
            {toast}
          </div>
        )}
      </div>
    </section>
  );
}
