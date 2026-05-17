import { useEffect, useState } from "react";

interface Props {
  onClose: () => void;
  onFound: (ingredients: string[]) => void;
}

const DEMO_POOL = [
  { id: "помидор", emoji: "🍅", name: "Помидор" },
  { id: "яйца", emoji: "🥚", name: "Яйца" },
  { id: "сыр", emoji: "🧀", name: "Сыр" },
  { id: "лук", emoji: "🧅", name: "Лук" },
  { id: "чеснок", emoji: "🧄", name: "Чеснок" },
  { id: "морковь", emoji: "🥕", name: "Морковь" },
];

function pickRandom<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

type Phase = "scanning" | "found";

export function ScanModal({ onClose, onFound }: Props) {
  const [phase, setPhase] = useState<Phase>("scanning");
  const [found, setFound] = useState<typeof DEMO_POOL>([]);

  useEffect(() => {
    const picked = pickRandom(DEMO_POOL, 3 + Math.floor(Math.random() * 2));
    const timer = window.setTimeout(() => {
      setFound(picked);
      setPhase("found");
    }, 2000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (phase !== "found") return;
    const timer = window.setTimeout(() => {
      onFound(found.map((f) => f.id));
      onClose();
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [phase, found, onFound, onClose]);

  return (
    <div className="scan-overlay" onClick={onClose}>
      <div className="scan-card" onClick={(e) => e.stopPropagation()}>
        {phase === "scanning" ? (
          <>
            <div className="scan-camera">
              <div className="scan-line" />
              <div className="scan-corner tl" />
              <div className="scan-corner tr" />
              <div className="scan-corner bl" />
              <div className="scan-corner br" />
            </div>
            <p className="scan-status">
              Сканирую продукты<span className="scan-dots"><span>.</span><span>.</span><span>.</span></span>
            </p>
          </>
        ) : (
          <>
            <div className="scan-success">
              <span className="scan-check">✓</span>
            </div>
            <p className="scan-status">Найдено {found.length} продукта!</p>
            <div className="scan-found-list">
              {found.map((item) => (
                <span key={item.id} className="scan-found-chip">
                  {item.emoji} {item.name}
                </span>
              ))}
            </div>
          </>
        )}
        <p className="scan-demo-note">Демо — настоящая камера в разработке</p>
      </div>
    </div>
  );
}
