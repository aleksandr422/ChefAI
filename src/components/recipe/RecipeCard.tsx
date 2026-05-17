import { useState } from "react";
import type { MatchResult, Recipe } from "@core/types";
import { badgeText } from "@core/utils/match";

type ImgState = "loading" | "loaded" | "failed";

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
  const [imgState, setImgState] = useState<ImgState>("loading");

  const heroClass = [
    "hero",
    imgState === "loaded" ? "hero-loaded" : "",
    imgState === "failed" ? "hero-failed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article
      className="recipe-card"
      style={{ animationDelay: `${index * 50}ms` }}
      data-match={matchPct}
      onClick={onSelect}
    >
      <div
        className={heroClass}
        style={imgState === "loaded" ? { backgroundImage: `url(${recipe.image})` } : undefined}
        role="img"
        aria-label={recipe.title}
      >
        {/* Hidden probe image — drives the state machine */}
        <img
          key={recipe.image}
          src={recipe.image}
          alt=""
          aria-hidden="true"
          style={{ display: "none" }}
          onLoad={() => setImgState("loaded")}
          onError={() => setImgState("failed")}
        />

        {/* Gradient + emoji fallback — visible only when image fails */}
        <div
          className="hero-fallback"
          style={{ background: recipe.gradient }}
          aria-hidden="true"
        >
          <span className="fallback-emoji">{recipe.emoji}</span>
        </div>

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

        <div className="recipe-card-footer">
          <div className="tags-row">
            {recipe.tags.map((t) => (
              <span key={t} className="mini-tag">{t}</span>
            ))}
          </div>
          <button
            type="button"
            className="cook-btn"
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            aria-label={`Готовить: ${recipe.title}`}
          >
            Готовить →
          </button>
        </div>
      </div>
    </article>
  );
}
