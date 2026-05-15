import { useState } from "react";
import type { IngredientItem } from "@core/types";
import { scaleIngredient } from "@core/utils/scaling";

interface Props {
  ingredientsList: IngredientItem[];
  baseServings: number;
  servings: number;
}

export function IngredientsPanel({ ingredientsList, baseServings, servings }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="ing-panel">
      <button
        className="ing-toggle"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>Ингредиенты</span>
        <span className="ing-chevron" aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>

      <div className={`ing-body${open ? " ing-body--open" : ""}`} aria-hidden={!open}>
        <ul className="ing-list">
          {ingredientsList.map((item) => (
            <li className="ing-row" key={item.name}>
              <span className="ing-name">{item.name}</span>
              <span className="ing-amount" key={`${item.name}-${servings}`}>
                {scaleIngredient(item, baseServings, servings)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
