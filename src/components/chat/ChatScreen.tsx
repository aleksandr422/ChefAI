import { useEffect, useRef } from "react";
import { useChat } from "@core/hooks/useChat";
import { useNavigation } from "@core/hooks/useNavigation";
import { QUICK_REPLIES } from "@core/data/recipes";
import { MessageBubble, TypingBubble } from "./MessageBubble";
import { QuickReplies } from "./QuickReplies";
import { Composer } from "./Composer";

export function ChatScreen() {
  const { closeChat } = useNavigation();
  const { messages, loading, send } = useChat();
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading]);

  const isEmpty = messages.length === 0 && !loading;

  return (
    <div className="chat-overlay" role="dialog" aria-label="Чат с шефом ChefAI">
      <header className="chat-header">
        <div className="chat-avatar" aria-hidden="true">👨‍🍳</div>
        <div className="chat-titles">
          <h3>Шеф ChefAI</h3>
          <p className="chat-status">
            {loading ? "печатает…" : "на связи · отвечает мгновенно"}
          </p>
        </div>
        <button
          className="chat-close"
          type="button"
          aria-label="Закрыть чат"
          onClick={closeChat}
        >
          ✕
        </button>
      </header>

      <div className="chat-messages" ref={listRef}>
        {isEmpty && (
          <div className="chat-empty">
            <div className="big" aria-hidden="true">👨‍🍳</div>
            Привет! Я Шеф ChefAI. Спроси про замены, упрощение рецептов или техники готовки.
          </div>
        )}
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
        {loading && <TypingBubble />}
      </div>

      <QuickReplies
        suggestions={QUICK_REPLIES}
        onPick={(s) => send(s)}
        disabled={loading}
      />

      <Composer onSend={send} disabled={loading} />
    </div>
  );
}
