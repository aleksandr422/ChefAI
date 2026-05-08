import { useCallback } from "react";
import { useAppStore } from "../store/useAppStore";
import { cryptoRandomId, sendMessageToChef } from "../services/chefApi";
import type { ChatMessage } from "../types";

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
        const history = useAppStore.getState().chatMessages;
        const reply = await sendMessageToChef(trimmed, history);
        append(reply);
      } catch (err) {
        append({
          id: cryptoRandomId(),
          role: "assistant",
          content:
            err instanceof Error
              ? `Не получилось связаться с шефом: ${err.message}`
              : "Не получилось связаться с шефом.",
          createdAt: Date.now(),
        });
      } finally {
        setLoading(false);
      }
    },
    [append, loading, setLoading],
  );

  return { messages, loading, send, clear };
}
