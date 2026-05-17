import { Home, Carrot, BookOpen, Flame, Heart } from "lucide-react";
import type { LucideProps } from "lucide-react";
import { useNavigation } from "@core/hooks/useNavigation";
import type { TabId } from "@core/types";

interface TabDef {
  id: TabId;
  Icon: React.ComponentType<LucideProps>;
  label: string;
}

const TABS: TabDef[] = [
  { id: "home", Icon: Home, label: "Главная" },
  { id: "products", Icon: Carrot, label: "Продукты" },
  { id: "recipes", Icon: BookOpen, label: "Рецепты" },
  { id: "cooking", Icon: Flame, label: "Готовим" },
  { id: "favorites", Icon: Heart, label: "Избр." },
];

export function BottomTabBar() {
  const { currentTab, goTo } = useNavigation();
  return (
    <nav className="tabbar" aria-label="Bottom navigation">
      {TABS.map((t) => {
        const active = currentTab === t.id;
        return (
          <button
            key={t.id}
            type="button"
            className={`tab${active ? " is-active" : ""}`}
            aria-current={active ? "page" : undefined}
            onClick={() => goTo(t.id)}
          >
            <div className="tab-icon" aria-hidden="true">
              <t.Icon size={22} strokeWidth={active ? 2.5 : 2} />
            </div>
            <div className="tab-label">{t.label}</div>
          </button>
        );
      })}
    </nav>
  );
}
