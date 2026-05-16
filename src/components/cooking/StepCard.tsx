import { useState, useEffect } from "react";
import type { IngredientItem, RecipeStep } from "@core/types";
import { formatMMSS } from "@core/utils/time";
import { IngredientsPanel } from "./IngredientsPanel";

type ImgState = "loading" | "loaded" | "failed";

interface Props {
  step: RecipeStep;
  recipeImage: string;
  ingredientsList: IngredientItem[];
  baseServings: number;
  servings: number;
  index: number;
  total: number;
  isFirst: boolean;
  isLast: boolean;
  timerLeft: number;
  timerRunning: boolean;
  onBack: () => void;
  onNext: () => void;
  onStartPause: () => void;
  onResetTimer: () => void;
}

export function StepCard({
  step,
  recipeImage,
  ingredientsList,
  baseServings,
  servings,
  index,
  total,
  isFirst,
  isLast,
  timerLeft,
  timerRunning,
  onBack,
  onNext,
  onStartPause,
  onResetTimer,
}: Props) {
  const percent = Math.round(((index + 1) / total) * 100);
  const showTimer = (step.timer || 0) > 0;
  const timerDone = showTimer && timerLeft === 0 && !timerRunning;

  const [imgState, setImgState] = useState<ImgState>("loading");

  // Reset hero image probe when recipe changes
  useEffect(() => { setImgState("loading"); }, [recipeImage]);

  const stepHeroClass = [
    "step-hero",
    imgState === "loaded" ? "step-hero-loaded" : "",
    imgState === "failed" ? "step-hero-failed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="step-card">
      <div
        className={stepHeroClass}
        style={imgState === "loaded" ? { backgroundImage: `url(${recipeImage})` } : undefined}
        role="img"
        aria-label={step.title}
      >
        {/* Hidden probe — drives load state */}
        <img
          key={recipeImage}
          src={recipeImage}
          alt=""
          aria-hidden="true"
          style={{ display: "none" }}
          onLoad={() => setImgState("loaded")}
          onError={() => setImgState("failed")}
        />
        {/* Fallback gradient shown when image fails */}
        <div
          className="step-hero-fallback"
          style={{ background: step.gradient }}
          aria-hidden="true"
        />
        <div className="step-emoji">{step.emoji}</div>
      </div>
      <div className="step-body">
        <div className="progress-top">
          <div className="progress-step">Шаг {index + 1} из {total}</div>
          <div className="progress-pct">{percent}%</div>
        </div>
        <div className="bar">
          <div className="fill" style={{ width: `${percent}%` }} />
        </div>

        <h3 className="step-title">{step.title}</h3>

        <IngredientsPanel
          ingredientsList={ingredientsList}
          baseServings={baseServings}
          servings={servings}
        />

        <p className="step-desc">{step.description}</p>

        {step.cues && (
          <div className="cues-block">
            {step.cues.readiness && (
              <div className="cue cue-ready">
                <span className="cue-icon">✓</span>
                <div>
                  <span className="cue-label">Готовность</span>
                  <p>{step.cues.readiness}</p>
                </div>
              </div>
            )}
            {step.cues.warning && (
              <div className="cue cue-warn">
                <span className="cue-icon">⚠️</span>
                <div>
                  <span className="cue-label">Важно</span>
                  <p>{step.cues.warning}</p>
                </div>
              </div>
            )}
            {step.cues.heat && (
              <div className="cue cue-heat">
                <span className="cue-icon">🔥</span>
                <div>
                  <span className="cue-label">Огонь</span>
                  <p>{step.cues.heat}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {showTimer && (
          <div className="timer">
            <div className="time">{timerDone ? "Готово!" : formatMMSS(timerLeft)}</div>
            <div className="timer-actions">
              <button className="btn primary" type="button" onClick={onStartPause}>
                {timerRunning ? "Пауза" : "Старт"}
              </button>
              <button className="btn secondary" type="button" onClick={onResetTimer}>
                Сброс
              </button>
            </div>
          </div>
        )}

        <div className="nav-row">
          <button
            className={`btn secondary${isFirst ? " disabled" : ""}`}
            type="button"
            disabled={isFirst}
            onClick={onBack}
          >
            Назад
          </button>
          <button className="btn primary" type="button" onClick={onNext}>
            {isLast ? "Завершить 🎉" : "Далее"}
          </button>
        </div>
      </div>
    </div>
  );
}
