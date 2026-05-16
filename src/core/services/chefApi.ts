import type { ChatMessage, Recipe } from "../types";

export interface SendMessageOptions {
  currentRecipe?: Recipe | null;
  chefName?: string;
  chefDescription?: string;
  signal?: AbortSignal;
}

const FALLBACK_MESSAGE = "Кажется, я отвлёкся, попробуй ещё раз 🤔";

/**
 * Send a message to the ChefAI assistant via the /api/chat serverless function.
 *
 * The OpenAI API key lives ONLY on the server (process.env.OPENAI_API_KEY).
 * Network/server errors are converted into a friendly assistant reply so the UI
 * can render them as a normal chat bubble.
 */
export async function sendMessageToChef(
  message: string,
  history: ChatMessage[] = [],
  options: SendMessageOptions = {},
): Promise<ChatMessage> {
  const payload = {
    message,
    history: history.map((m) => ({ role: m.role, content: m.content })),
    chefName: options.chefName ?? null,
    chefDescription: options.chefDescription ?? null,
    ...(options.currentRecipe
      ? {
          currentRecipe: {
            title: options.currentRecipe.title,
            ingredients: options.currentRecipe.ingredients,
            steps: options.currentRecipe.steps.map((s) => ({
              title: s.title,
              description: s.description,
            })),
          },
        }
      : {}),
  };

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: options.signal,
    });

    if (!res.ok) {
      let serverError: string | null = null;
      try {
        const data = (await res.json()) as { error?: unknown };
        if (typeof data.error === "string") serverError = data.error;
      } catch {
        // Body wasn't JSON — fall back to generic message.
      }
      return assistantMessage(serverError ?? FALLBACK_MESSAGE);
    }

    const data = (await res.json()) as { reply?: unknown };
    if (typeof data.reply !== "string" || !data.reply.trim()) {
      return assistantMessage(FALLBACK_MESSAGE);
    }
    return assistantMessage(data.reply.trim());
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw err;
    }
    return assistantMessage(FALLBACK_MESSAGE);
  }
}

function assistantMessage(content: string): ChatMessage {
  return {
    id: cryptoRandomId(),
    role: "assistant",
    content,
    createdAt: Date.now(),
  };
}

export function cryptoRandomId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
