import { useCallback } from "react";
import { useAppStore } from "../store/useAppStore";
import { cryptoRandomId, sendMessageToChef } from "../services/chefApi";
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

        const reply = await sendMessageToChef(trimmed, history, {
          currentRecipe,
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
