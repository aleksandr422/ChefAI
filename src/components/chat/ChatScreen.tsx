import { useEffect, useRef, useState } from "react";
import { useChat } from "@core/hooks/useChat";
import { useNavigation } from "@core/hooks/useNavigation";
import { useChef } from "@core/hooks/useChef";
import { useAppStore } from "@core/store/useAppStore";
import { QUICK_REPLIES } from "@core/data/recipes";
import { MessageBubble, TypingBubble } from "./MessageBubble";
import { QuickReplies } from "./QuickReplies";
import { Composer } from "./Composer";
import { ChefAvatar } from "./ChefAvatar";
import { ChefOnboarding } from "./ChefOnboarding";
import { ChefSettings } from "./ChefSettings";

const EXAMPLE_CHIPS = [
  { icon: "💡", text: "Что приготовить из помидоров и яиц?" },
  { icon: "🔄", text: "Чем заменить сливки?" },
  { icon: "🌡", text: "На каком огне жарить лук?" },
  { icon: "⏱", text: "Как понять что мясо готово?" },
];

export function ChatScreen() {
  const { closeChat } = useNavigation();
  const { messages, loading, send, clear } = useChat();
  const { chef, saveChef } = useChef();
  const showToast = useAppStore((s) => s.showToast);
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
              <ChefAvatar presetId={presetId} size={80} />
            </div>
            <h3 className="chat-empty-heading">Привет! Я {displayName} 👋</h3>
            <p className="chat-empty-body">
              Я твой AI-помощник на кухне. Спрашивай что угодно про готовку —
              я знаю всё про замены, технику и почему соус не получается.
            </p>
            <p className="chat-empty-label">Например, можно спросить:</p>
            <div className="chat-example-chips">
              {EXAMPLE_CHIPS.map((chip) => (
                <button
                  key={chip.text}
                  type="button"
                  className="chat-example-chip"
                  onClick={() => send(chip.text)}
                >
                  <span className="chip-icon">{chip.icon}</span>
                  <span>{chip.text}</span>
                </button>
              ))}
            </div>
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
          onSave={(updated) => {
            saveChef(updated);
            setShowSettings(false);
            showToast(`Шеф изменён на ${updated.name}`);
          }}
          onCancel={() => setShowSettings(false)}
          onClearChat={() => {
            clear();
            setShowSettings(false);
            showToast("Чат сброшен");
          }}
        />
      )}
    </div>
  );
}
