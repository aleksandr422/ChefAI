import { useNavigation } from "@core/hooks/useNavigation";
import type { TabId } from "@core/types";

interface TabDef {
  id: TabId;
  icon: string;
  label: string;
}

const TABS: TabDef[] = [
  { id: "home", icon: "🏠", label: "Главная" },
  { id: "products", icon: "🥕", label: "Продукты" },
  { id: "recipes", icon: "📖", label: "Рецепты" },
  { id: "cooking", icon: "🔥", label: "Готовим" },
  { id: "favorites", icon: "❤️", label: "Избр." },
  { id: "list", icon: "🛒", label: "Список" },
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
            <div className="tab-icon" aria-hidden="true">{t.icon}</div>
            <div className="tab-label">{t.label}</div>
          </button>
        );
      })}
    </nav>
  );
}
