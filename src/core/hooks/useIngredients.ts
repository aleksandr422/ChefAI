import { useAppStore, selectUserIngredients } from "../store/useAppStore";

export function useIngredients() {
  const activeChipIds = useAppStore((s) => s.activeChipIds);
  const freeText = useAppStore((s) => s.freeTextIngredients);
  const toggleChip = useAppStore((s) => s.toggleChip);
  const setFreeText = useAppStore((s) => s.setFreeText);
  const userIngredients = useAppStore(selectUserIngredients);

  return { activeChipIds, freeText, toggleChip, setFreeText, userIngredients };
}
