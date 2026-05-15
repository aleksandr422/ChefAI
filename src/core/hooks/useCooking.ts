import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RECIPES } from "../data/recipes";
import type { Recipe } from "../types";
import { useAppStore } from "../store/useAppStore";

export interface CookingState {
  recipe: Recipe | null;
  step: number;
  total: number;
  finished: boolean;
  timerLeft: number;
  timerRunning: boolean;
  servings: number;
  setServings: (n: number) => void;
  goNext: () => void;
  goBack: () => void;
  startPauseTimer: () => void;
  resetTimer: () => void;
  reset: () => void;
}

export function useCooking(): CookingState {
  const title = useAppStore((s) => s.currentRecipeTitle);
  const recipe = useMemo<Recipe | null>(
    () => (title ? RECIPES.find((r) => r.title === title) ?? null : null),
    [title],
  );
  const total = recipe?.steps.length ?? 0;

  const [step, setStep] = useState(0);
  const [servings, setServingsState] = useState(recipe?.baseServings ?? 2);
  const [timerLeft, setTimerLeft] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const setServings = useCallback((n: number) => {
    setServingsState(Math.min(12, Math.max(1, n)));
  }, []);

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setTimerRunning(false);
  }, []);

  // Reset step + servings when recipe changes
  useEffect(() => {
    setStep(0);
    setServingsState(recipe?.baseServings ?? 2);
    clearTimer();
    const initial = recipe?.steps[0]?.timer ?? 0;
    setTimerLeft(initial);
  }, [recipe, clearTimer]);

  // When current step changes, reset its timer
  useEffect(() => {
    clearTimer();
    if (recipe && step < recipe.steps.length) {
      setTimerLeft(recipe.steps[step]?.timer ?? 0);
    }
  }, [step, recipe, clearTimer]);

  // Cleanup on unmount
  useEffect(() => () => clearTimer(), [clearTimer]);

  const goNext = useCallback(() => {
    setStep((s) => Math.min(s + 1, total));
  }, [total]);

  const goBack = useCallback(() => {
    setStep((s) => Math.max(0, s - 1));
  }, []);

  const startPauseTimer = useCallback(() => {
    if (!recipe) return;
    const stepTimer = recipe.steps[step]?.timer ?? 0;
    if (stepTimer <= 0) return;

    if (timerRunning) {
      clearTimer();
      return;
    }
    setTimerRunning(true);
    if (timerLeft <= 0) setTimerLeft(stepTimer);

    intervalRef.current = window.setInterval(() => {
      setTimerLeft((prev) => {
        if (prev <= 1) {
          if (intervalRef.current !== null) {
            window.clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [clearTimer, recipe, step, timerLeft, timerRunning]);

  const resetTimer = useCallback(() => {
    clearTimer();
    if (recipe) setTimerLeft(recipe.steps[step]?.timer ?? 0);
  }, [clearTimer, recipe, step]);

  const reset = useCallback(() => {
    clearTimer();
    setStep(0);
    setTimerLeft(recipe?.steps[0]?.timer ?? 0);
  }, [clearTimer, recipe]);

  return {
    recipe,
    step,
    total,
    finished: total > 0 && step >= total,
    timerLeft,
    timerRunning,
    servings,
    setServings,
    goNext,
    goBack,
    startPauseTimer,
    resetTimer,
    reset,
  };
}
