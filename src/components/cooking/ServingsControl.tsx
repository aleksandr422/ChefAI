import { useState, useEffect } from "react";

const MIN = 1;
const MAX = 12;

interface Props {
  servings: number;
  onDecrement: () => void;
  onIncrement: () => void;
}

export function ServingsControl({ servings, onDecrement, onIncrement }: Props) {
  const [hint, setHint] = useState<string | null>(null);

  useEffect(() => {
    if (servings <= MIN) {
      setHint("Минимум 1 порция");
    } else if (servings >= MAX) {
      setHint("Максимум 12 порций");
    } else {
      setHint(null);
    }
  }, [servings]);

  return (
    <div className="servings-card">
      <div className="servings-left">
        <span className="servings-label">Порций</span>
        <span className="servings-total" key={servings}>{servings}</span>
      </div>
      <div className="servings-controls">
        <button
          className="servings-btn"
          type="button"
          aria-label="Уменьшить порции"
          disabled={servings <= MIN}
          onClick={onDecrement}
        >
          −
        </button>
        <span className="servings-number" key={`n-${servings}`}>{servings}</span>
        <button
          className="servings-btn"
          type="button"
          aria-label="Увеличить порции"
          disabled={servings >= MAX}
          onClick={onIncrement}
        >
          +
        </button>
      </div>
      {hint && <div className="servings-hint">{hint}</div>}
    </div>
  );
}
