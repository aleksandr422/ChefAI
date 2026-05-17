import { MessageCircle } from "lucide-react";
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
      <MessageCircle size={20} strokeWidth={2} />
    </button>
  );
}
