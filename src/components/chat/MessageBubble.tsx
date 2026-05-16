import type { ChatMessage } from "@core/types";
import { ChefAvatar } from "./ChefAvatar";

interface Props {
  message: ChatMessage;
  presetId?: string;
}

export function MessageBubble({ message, presetId }: Props) {
  if (message.role === "assistant" && presetId) {
    return (
      <div className="bubble-row">
        <div className="bubble-avatar-wrap">
          <ChefAvatar presetId={presetId} size={32} />
        </div>
        <div className="bubble assistant">{message.content}</div>
      </div>
    );
  }
  return <div className={`bubble ${message.role}`}>{message.content}</div>;
}

interface TypingProps {
  presetId?: string;
}

export function TypingBubble({ presetId }: TypingProps) {
  const dots = (
    <div className="bubble assistant typing" aria-label="Шеф печатает">
      <span className="dot" />
      <span className="dot" />
      <span className="dot" />
    </div>
  );

  if (presetId) {
    return (
      <div className="bubble-row">
        <div className="bubble-avatar-wrap">
          <ChefAvatar presetId={presetId} size={32} />
        </div>
        {dots}
      </div>
    );
  }

  return dots;
}
