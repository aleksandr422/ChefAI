interface Props {
  suggestions: string[];
  onPick: (s: string) => void;
  disabled?: boolean;
}

export function QuickReplies({ suggestions, onPick, disabled }: Props) {
  return (
    <div className="quick-replies" aria-label="Быстрые подсказки">
      {suggestions.map((s) => (
        <button
          key={s}
          type="button"
          className="quick-reply"
          disabled={disabled}
          onClick={() => onPick(s)}
        >
          {s}
        </button>
      ))}
    </div>
  );
}
