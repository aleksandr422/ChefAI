import { useCallback } from "react";
import { useAppStore } from "../store/useAppStore";
import { cryptoRandomId, sendMessageToChef } from "../services/chefApi";
import { CHEF_KEY } from "../hooks/useChef";
import { CHEF_PRESETS } from "../data/chefs";
import { RECIPES } from "../data/recipes";
import type { ChatMessage, Recipe } from "../types";

export function useChat() {
  const messages = useAppStore((s) => s.chatMessages);
  const loading = useAppStore((s) => s.chatLoading);
  const append = useAppStore((s) => s.appendChatMessage);
  const setLoading = useAppStore((s) => s.setChatLoading);
  const clear = useAppStore((s) => s.clearChat);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;

      const userMsg: ChatMessage = {
        id: cryptoRandomId(),
        role: "user",
        content: trimmed,
        createdAt: Date.now(),
      };
      append(userMsg);
      setLoading(true);

      try {
        const state = useAppStore.getState();
        const history = state.chatMessages;
        const currentRecipe: Recipe | null = state.currentRecipeTitle
          ? RECIPES.find((r) => r.title === state.currentRecipeTitle) ?? null
          : null;

        let chefName: string | undefined;
        let chefDescription: string | undefined;
        try {
          const raw = localStorage.getItem(CHEF_KEY);
          if (raw) {
            const { presetId, name } = JSON.parse(raw) as { presetId?: string; name?: string };
            chefName = name;
            chefDescription = CHEF_PRESETS.find((p) => p.id === presetId)?.description;
          }
        } catch { /* ignore */ }

        const reply = await sendMessageToChef(trimmed, history, {
          currentRecipe,
          chefName,
          chefDescription,
        });
        append(reply);
      } finally {
        setLoading(false);
      }
    },
    [append, loading, setLoading],
  );

  return { messages, loading, send, clear };
}
