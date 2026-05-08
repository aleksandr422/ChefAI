import { useNavigation } from "@core/hooks/useNavigation";

export function ChatFab() {
  const { openChat } = useNavigation();
  return (
    <button
      className="fab"
      type="button"
      aria-label="Открыть чат с шефом"
      onClick={openChat}
    >
      <span className="fab-icon" aria-hidden="true">💬</span>
    </button>
  );
}
