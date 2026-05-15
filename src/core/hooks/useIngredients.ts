import { useAppStore, selectUserIngredients } from "../store/useAppStore";

export function useIngredients() {
  const activeChipIds = useAppStore((s) => s.activeChipIds);
  const freeText = useAppStore((s) => s.freeTextIngredients);
  const customIngredients = useAppStore((s) => s.customIngredients);
  const toggleChip = useAppStore((s) => s.toggleChip);
  const setActiveChips = useAppStore((s) => s.setActiveChips);
  const setFreeText = useAppStore((s) => s.setFreeText);
  const addCustomIngredient = useAppStore((s) => s.addCustomIngredient);
  const userIngredients = useAppStore(selectUserIngredients);

  return {
    activeChipIds,
    freeText,
    customIngredients,
    toggleChip,
    setActiveChips,
    setFreeText,
    addCustomIngredient,
    userIngredients,
  };
}
