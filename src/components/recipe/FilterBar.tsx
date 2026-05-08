import type { RecipeFilter } from "@core/types";

interface Props {
  active: RecipeFilter;
  onChange: (f: RecipeFilter) => void;
}

const FILTERS: { id: RecipeFilter; emoji: string; label: string }[] = [
  { id: "all", emoji: "🍽", label: "Все" },
  { id: "healthier", emoji: "🥗", label: "Полезнее" },
  { id: "cheaper", emoji: "💰", label: "Дешевле" },
  { id: "faster", emoji: "⚡", label: "Быстрее" },
];

export function FilterBar({ active, onChange }: Props) {
  return (
    <section className="ai-bar" aria-label="ChefAI suggestion filters">
      <p className="ai-note">✨ ChefAI предлагает варианты получше</p>
      <div className="filters" role="tablist" aria-label="Recipe filters">
        {FILTERS.map((f) => {
          const isActive = active === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-chip${isActive ? " is-active" : ""}`}
              onClick={() => onChange(f.id)}
            >
              <div className="f-emoji" aria-hidden="true">{f.emoji}</div>
              <div className="f-label">{f.label}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
