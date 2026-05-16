import { useEffect, useRef, useState } from "react";
import { useChat } from "@core/hooks/useChat";
import { useNavigation } from "@core/hooks/useNavigation";
import { useChef } from "@core/hooks/useChef";
import { QUICK_REPLIES } from "@core/data/recipes";
import { MessageBubble, TypingBubble } from "./MessageBubble";
import { QuickReplies } from "./QuickReplies";
import { Composer } from "./Composer";
import { ChefAvatar } from "./ChefAvatar";
import { ChefOnboarding } from "./ChefOnboarding";
import { ChefSettings } from "./ChefSettings";

export function ChatScreen() {
  const { closeChat } = useNavigation();
  const { messages, loading, send, clear } = useChat();
  const { chef, saveChef } = useChef();
  const [showSettings, setShowSettings] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading]);

  const displayName = chef?.name ?? "Шеф ChefAI";
  const presetId = chef?.presetId ?? "ren";
  const isEmpty = messages.length === 0 && !loading;

  // ── First-time onboarding ────────────────────────────────────────────────────
  if (chef === null) {
    return (
      <div className="chat-overlay" role="dialog" aria-label="Выбор шефа">
        <header className="chat-header">
          <div className="chat-avatar">
            <ChefAvatar presetId="ren" size={44} />
          </div>
          <div className="chat-titles">
            <h3>ChefAI</h3>
            <p className="chat-status">Познакомимся?</p>
          </div>
          <button
            className="chat-close"
            type="button"
            aria-label="Закрыть"
            onClick={closeChat}
          >
            ✕
          </button>
        </header>
        <ChefOnboarding
          onDone={(name, pid) => saveChef({ presetId: pid, name })}
        />
      </div>
    );
  }

  // ── Regular chat ─────────────────────────────────────────────────────────────
  return (
    <div className="chat-overlay" role="dialog" aria-label={`Чат с ${displayName}`}>
      <header className="chat-header">
        <div className="chat-avatar">
          <ChefAvatar presetId={presetId} size={44} />
        </div>
        <div className="chat-titles">
          <h3>{displayName}</h3>
          <p className="chat-status">
            {loading ? "печатает…" : "на связи · отвечает мгновенно"}
          </p>
        </div>
        <button
          className="chat-icon-btn"
          type="button"
          aria-label="Настройки шефа"
          onClick={() => setShowSettings(true)}
        >
          ⚙️
        </button>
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
            <div className="chat-empty-avatar">
              <ChefAvatar presetId={presetId} size={72} />
            </div>
            {`Привет! Я ${displayName} 👋 Спрашивай что угодно про готовку!`}
          </div>
        )}
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} presetId={presetId} />
        ))}
        {loading && <TypingBubble presetId={presetId} />}
      </div>

      <QuickReplies
        suggestions={QUICK_REPLIES}
        onPick={(s) => send(s)}
        disabled={loading}
      />

      <Composer onSend={send} disabled={loading} />

      {showSettings && (
        <ChefSettings
          currentChef={chef}
          onSave={(updated) => { saveChef(updated); setShowSettings(false); }}
          onCancel={() => setShowSettings(false)}
          onClearChat={() => { clear(); setShowSettings(false); }}
        />
      )}
    </div>
  );
}
