import type { ChatMessage } from "@core/types";

interface Props {
  message: ChatMessage;
}

export function MessageBubble({ message }: Props) {
  return <div className={`bubble ${message.role}`}>{message.content}</div>;
}

export function TypingBubble() {
  return (
    <div className="bubble assistant typing" aria-label="Шеф печатает">
      <span className="dot" />
      <span className="dot" />
      <span className="dot" />
    </div>
  );
}
