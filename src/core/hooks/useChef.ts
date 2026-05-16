import { useState } from "react";
import type { ChefSelection } from "../types";

export const CHEF_KEY = "chefai_chef";

function readChef(): ChefSelection | null {
  try {
    const raw = localStorage.getItem(CHEF_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ChefSelection>;
      if (typeof parsed.presetId === "string" && typeof parsed.name === "string") {
        return { presetId: parsed.presetId, name: parsed.name };
      }
    }
  } catch { /* ignore */ }
  return null;
}

export function useChef() {
  const [chef, setChefState] = useState<ChefSelection | null>(readChef);

  const saveChef = (selection: ChefSelection) => {
    try {
      localStorage.setItem(CHEF_KEY, JSON.stringify(selection));
    } catch { /* ignore */ }
    setChefState(selection);
  };

  return { chef, saveChef };
}
