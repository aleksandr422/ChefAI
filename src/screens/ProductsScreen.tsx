import { useState, useMemo, useRef } from "react";
import { Camera } from "lucide-react";
import { ALL_INGREDIENTS, CATEGORIES } from "@core/data/ingredients";
import type { CategoryId } from "@core/data/ingredients";
import { useIngredients } from "@core/hooks/useIngredients";
import { useNavigation } from "@core/hooks/useNavigation";
import { useAppStore } from "@core/store/useAppStore";
import { ScanModal } from "@/components/ScanModal/ScanModal";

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
  const showToast = useAppStore((s) => s.showToast);

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [scanOpen, setScanOpen] = useState(false);
  const [animatingChips, setAnimatingChips] = useState<Set<string>>(new Set());
  const [hasSaved, setHasSaved] = useState(() => !!localStorage.getItem(FRIDGE_KEY));
  const catTabsRef = useRef<HTMLDivElement>(null);

  const triggerChipAnim = (id: string) => {
    setAnimatingChips((prev) => new Set(prev).add(id));
    setTimeout(() => {
      setAnimatingChips((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 250);
  };

  const allItems = useMemo(() => [
    ...ALL_INGREDIENTS,
    ...customIngredients.map((name) => ({
      id: name.toLowerCase(),
      emoji: "✏️",
      name,
      category: "custom" as const,
    })),
  ], [customIngredients]);

  const visibleCategories = useMemo(() => {
    if (customIngredients.length === 0) return CATEGORIES;
    return [...CATEGORIES, { id: "custom" as CategoryId, emoji: "✏️", label: "Свои" }];
  }, [customIngredients]);

  const filtered = useMemo(() => {
    const byCat =
      activeCategory === "all"
        ? allItems
        : allItems.filter((i) => i.category === activeCategory);
    const q = query.trim().toLowerCase();
    if (!q) return byCat;
    return byCat.filter((i) => i.name.toLowerCase().includes(q));
  }, [allItems, activeCategory, query]);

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
    setHasSaved(true);
    showToast("Набор сохранён ✓");
  };

  const loadFridge = () => {
    const saved = localStorage.getItem(FRIDGE_KEY);
    if (!saved) return;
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

  const handleScanDone = (foundIds: string[]) => {
    const newIds = foundIds.filter((id) => !activeChipIds.includes(id));
    if (newIds.length > 0) setActiveChips([...activeChipIds, ...newIds]);
    showToast("Продукты добавлены ✓");
  };

  const count = activeChipIds.length;
  const noResults = filtered.length === 0 && query.trim().length > 0;

  return (
    <section className="screen" data-screen="products" aria-label="Продукты">
      <div className="screen-content top">
        <h2 className="h2">Что есть дома?</h2>
        <p className="sub">Выбери продукты из списка</p>

        {/* ── Search + camera in one row ── */}
        <div className="prod-search-row">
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
          <button
            className="prod-camera-icon-btn"
            type="button"
            aria-label="Сфотографировать холодильник"
            onClick={() => setScanOpen(true)}
          >
            <Camera size={20} strokeWidth={2} />
          </button>
        </div>

        {/* ── Fridge link (power-user, shown only if saved set exists) ── */}
        {hasSaved && (
          <button
            className="prod-fridge-link"
            type="button"
            onClick={loadFridge}
          >
            🥶&nbsp;Использовать мой холодильник
          </button>
        )}

        <div className="prod-divider" />

        {/* ── Selected bar ── */}
        <div className={`sel-bar${count === 0 ? " sel-bar-empty" : ""}`}>
          <div className="sel-bar-top">
            <span className="sel-label">
              {count === 0
                ? "Выбери хотя бы 1 продукт, чтобы найти рецепты"
                : `Выбрано: ${count} ${plural(count)}`}
            </span>
            {count > 0 && (
              <button
                className="sel-save-text"
                type="button"
                title="Сохранить как «Мой холодильник»"
                aria-label="Сохранить набор"
                onClick={saveFridge}
              >
                💾 Сохранить
              </button>
            )}
          </div>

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
                  >
                    {item.emoji}&nbsp;{item.name}&nbsp;<span className="sel-x">✕</span>
                  </button>
                ))}
              </div>
              <div className="sel-bar-bottom">
                <button
                  className="sel-go-btn"
                  type="button"
                  onClick={() => goTo("recipes")}
                >
                  Готово →
                </button>
              </div>
            </>
          )}
        </div>

        <div className="prod-divider" />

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

        <div className="prod-divider" />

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
              const animating = animatingChips.has(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="checkbox"
                  aria-checked={active}
                  className={`ing-chip${active ? " is-active" : ""}${animating ? " chip-pop" : ""}`}
                  onClick={() => {
                    toggleChip(item.id);
                    triggerChipAnim(item.id);
                  }}
                >
                  <span className="ing-chip-emoji" aria-hidden="true">{item.emoji}</span>
                  <span className="ing-chip-name">{item.name}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* ── Inline find button at bottom of list ── */}
        <button
          className={`find-inline${count === 0 ? " find-inline-disabled" : ""}`}
          type="button"
          disabled={count === 0}
          onClick={() => count > 0 && goTo("recipes")}
        >
          {count === 0
            ? "Выбери продукты"
            : `Найти рецепты → (${count} ${plural(count)})`}
        </button>

        {/* ── Scan modal ── */}
        {scanOpen && (
          <ScanModal
            onClose={() => setScanOpen(false)}
            onFound={handleScanDone}
          />
        )}
      </div>
    </section>
  );
}
