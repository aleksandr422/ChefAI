import type { RecipeStep } from "@core/types";
import { formatMMSS } from "@core/utils/time";

interface Props {
  step: RecipeStep;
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

  return (
    <div className="step-card">
      <div className="step-hero" style={{ background: step.gradient }}>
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
        <p className="step-desc">{step.description}</p>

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
