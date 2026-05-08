import type { MatchResult, Recipe } from "@core/types";
import { badgeText } from "@core/utils/match";

interface Props {
  recipe: Recipe;
  match: MatchResult;
  isFavorite: boolean;
  index: number;
  onToggleFavorite: () => void;
  onSelect: () => void;
}

export function RecipeCard({
  recipe,
  match,
  isFavorite,
  index,
  onToggleFavorite,
  onSelect,
}: Props) {
  const { used, missing, matchPct } = match;

  return (
    <article
      className="recipe-card"
      style={{ animationDelay: `${index * 50}ms` }}
      data-match={matchPct}
      onClick={onSelect}
    >
      <div className="hero" style={{ background: recipe.gradient }}>
        <div className={`match-badge${missing.length === 0 ? " is-perfect" : ""}`}>
          {badgeText(match)}
        </div>
        <button
          className="save-btn"
          type="button"
          aria-label={isFavorite ? "Убрать из избранного" : "Сохранить рецепт"}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
        >
          <span className="heart">{isFavorite ? "❤️" : "🤍"}</span>
        </button>
        <div className="hero-emoji">{recipe.emoji}</div>
      </div>

      <div className="recipe-body">
        <h3 className="recipe-title">{recipe.title}</h3>

        <div className="meta">
          <span>⏱ {recipe.time}</span>
          <span>🔥 {recipe.kcal}</span>
          <span>⭐ {recipe.difficulty}</span>
        </div>

        <p className="row-label">Используется:</p>
        <div className="pill-row">
          {used.map((i) => (
            <span key={i} className="pill used">{i}</span>
          ))}
        </div>

        {missing.length > 0 && (
          <>
            <p className="row-label miss" style={{ marginTop: 12 }}>Не хватает:</p>
            <div className="pill-row">
              {missing.map((i) => (
                <span key={i} className="pill missing">{i}</span>
              ))}
            </div>
          </>
        )}

        <div className="tags-row">
          {recipe.tags.map((t) => (
            <span key={t} className="mini-tag">{t}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
