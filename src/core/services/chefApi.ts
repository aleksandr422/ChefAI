import type { ChatMessage } from "../types";

const SYSTEM_PROMPT =
  "Ты — Шеф ChefAI, дружелюбный шеф-повар. Отвечай коротко и по делу на русском. " +
  "Помогай с заменой ингредиентов, упрощением рецептов, советами по технике.";

const MOCK_REPLIES: Record<string, string> = {
  "чем заменить сливки":
    "Сливки можно заменить смесью молока (200 мл) + 50 г сливочного масла, или сметаной 20%, или кокосовыми сливками для веган-варианта. Текстура будет чуть легче.",
  "можно без духовки":
    "Да! Большинство блюд я могу адаптировать под сковороду или мультиварку. Скажи, какое блюдо готовишь — предложу замену под крышкой на медленном огне.",
  соус:
    "Самый универсальный соус: 2 ст. ложки оливкового масла + зубчик чеснока + щепотка соли + базилик. Подходит к пасте, овощам и мясу.",
};

function mockReply(message: string): string {
  const lower = message.toLowerCase().trim().replace(/[?.!…]+$/u, "");
  for (const [key, reply] of Object.entries(MOCK_REPLIES)) {
    if (lower.includes(key)) return reply;
  }
  return `Ок, понял: «${message}». Расскажи чуть больше — какие продукты есть и сколько у тебя времени, и я предложу вариант.`;
}

export interface SendMessageOptions {
  signal?: AbortSignal;
}

/**
 * Send a message to ChefAI assistant.
 *
 * STUB IMPLEMENTATION — returns a mock reply with simulated latency.
 * To wire to Claude: replace the body with a fetch to your backend proxy.
 * The API key MUST live on the server, never on the client.
 *
 * Example backend (Node):
 *   const res = await anthropic.messages.create({
 *     model: "claude-opus-4-7",
 *     max_tokens: 512,
 *     system: SYSTEM_PROMPT,
 *     messages: history.map(m => ({ role: m.role, content: m.content })),
 *   });
 */
export async function sendMessageToChef(
  message: string,
  history: ChatMessage[] = [],
  _options: SendMessageOptions = {},
): Promise<ChatMessage> {
  // Reference args so they're considered used (placeholder for real impl).
  void history;
  void SYSTEM_PROMPT;

  await new Promise((resolve) => setTimeout(resolve, 600 + Math.random() * 600));

  // --- Real implementation (uncomment and remove mock when backend is ready) ---
  // const res = await fetch("/api/chat", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   signal: _options.signal,
  //   body: JSON.stringify({
  //     system: SYSTEM_PROMPT,
  //     messages: [
  //       ...history.map((m) => ({ role: m.role, content: m.content })),
  //       { role: "user", content: message },
  //     ],
  //   }),
  // });
  // if (!res.ok) throw new Error(`Chat request failed: ${res.status}`);
  // const data = (await res.json()) as { reply: string };
  // return {
  //   id: crypto.randomUUID(),
  //   role: "assistant",
  //   content: data.reply,
  //   createdAt: Date.now(),
  // };

  return {
    id: cryptoRandomId(),
    role: "assistant",
    content: mockReply(message),
    createdAt: Date.now(),
  };
}

export function cryptoRandomId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
