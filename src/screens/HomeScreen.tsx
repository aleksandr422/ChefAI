import { MessageCircle } from "lucide-react";
import { useNavigation } from "@core/hooks/useNavigation";
import { useAppStore } from "@core/store/useAppStore";
import { RECIPES } from "@core/data/recipes";

const PREVIEW_TITLES = [
  "Омлет с сыром и помидорами",
  "Шакшука",
  "Капрезе на скорую руку",
];

const PREVIEW_RECIPES = PREVIEW_TITLES.map((t) => RECIPES.find((r) => r.title === t)).filter(
  Boolean,
) as (typeof RECIPES)[number][];

const HOW_IT_WORKS = [
  {
    icon: "🥕",
    title: "Скажи, что есть в холодильнике",
    desc: "2–3 продукта — уже хватит",
  },
  {
    icon: "✨",
    title: "ChefAI подберёт рецепты",
    desc: "Только из твоих продуктов",
  },
  {
    icon: "🔥",
    title: "Готовь шаг за шагом",
    desc: "С таймерами и подсказками",
  },
];

export function HomeScreen() {
  const { goTo, openChat } = useNavigation();
  const setCurrentRecipe = useAppStore((s) => s.setCurrentRecipe);

  return (
    <section className="screen" data-screen="home" aria-label="ChefAI Главная">
      <div className="screen-content home-content">
        {/* ── Hero ── */}
        <div className="home-hero">
          <div className="logo" aria-hidden="true">
            <span>👨‍🍳</span>
          </div>
          <h1 className="title">ChefAI</h1>
          <p className="desc">
            Готовь из того, что есть. Просто введи ингредиенты — и ChefAI подберёт вкусные блюда
            за секунды.
          </p>
          <div className="home-cta-row">
            <button className="cta home-cta-main" type="button" onClick={() => goTo("products")}>
              Начать готовить
            </button>
            <div className="home-chat-wrap">
              <button
                className="home-chat-btn"
                type="button"
                aria-label="Спросить шефа"
                onClick={openChat}
              >
                <MessageCircle size={22} strokeWidth={2} />
              </button>
              <span className="home-chat-caption">Спросить шефа</span>
            </div>
          </div>
        </div>

        {/* ── How it works ── */}
        <div className="home-section">
          <h2 className="home-section-title">Как это работает</h2>
          <div className="how-it-works">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={i} className="how-step">
                <span className="how-icon" aria-hidden="true">{step.icon}</span>
                <div className="how-text">
                  <span className="how-title">{step.title}</span>
                  <span className="how-desc">{step.desc}</span>
                </div>
                {i < HOW_IT_WORKS.length - 1 && <div className="how-divider" />}
              </div>
            ))}
          </div>
        </div>

        {/* ── Recipe previews ── */}
        <div className="home-section">
          <h2 className="home-section-title">Что можно приготовить</h2>
          <p className="home-section-sub">Несколько идей из обычных продуктов</p>
          <div className="preview-row">
            {PREVIEW_RECIPES.map((recipe) => (
              <button
                key={recipe.title}
                type="button"
                className="preview-card"
                onClick={() => {
                  setCurrentRecipe(recipe.title);
                  goTo("cooking");
                }}
                aria-label={`Приготовить: ${recipe.title}`}
              >
                <div
                  className="preview-img"
                  style={{ background: recipe.gradient }}
                  aria-hidden="true"
                >
                  <span className="preview-emoji">{recipe.emoji}</span>
                </div>
                <div className="preview-info">
                  <span className="preview-name">{recipe.title}</span>
                  <span className="preview-time">⏱ {recipe.time}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
