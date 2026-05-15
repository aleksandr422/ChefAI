import { useCooking } from "@core/hooks/useCooking";
import { useNavigation } from "@core/hooks/useNavigation";
import { StepCard } from "@/components/cooking/StepCard";
import { ServingsControl } from "@/components/cooking/ServingsControl";

export function CookingScreen() {
  const { goTo } = useNavigation();
  const cooking = useCooking();
  const { recipe, step, total, finished, timerLeft, timerRunning, servings, setServings } = cooking;

  if (!recipe) {
    return (
      <section className="screen" data-screen="cooking" aria-label="Cooking">
        <div className="screen-content top">
          <div className="cook-empty">
            <div className="big-emoji" aria-hidden="true">🍳</div>
            <h2 className="empty-title">Выбери рецепт</h2>
            <p className="empty-text">Чтобы начать готовить, выбери блюдо в разделе «Рецепты».</p>
            <button className="cta" type="button" onClick={() => goTo("recipes")}>
              Перейти к рецептам
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (finished) {
    return (
      <section className="screen" data-screen="cooking" aria-label="Cooking">
        <div className="screen-content top">
          <div className="cook-header">
            <h2 className="cook-title">Готовим вместе</h2>
            <p className="cook-subtitle">{recipe.title} · {total} шагов</p>
          </div>
          <div className="cook-empty">
            <div className="big-emoji" aria-hidden="true">🎉</div>
            <h2 className="empty-title">Блюдо готово! Приятного аппетита 🍽</h2>
            <p className="empty-text">Хочешь выбрать что-то ещё? Вернёмся к подборке.</p>
            <button className="cta" type="button" onClick={() => goTo("recipes")}>
              К рецептам
            </button>
          </div>
        </div>
      </section>
    );
  }

  const currentStep = recipe.steps[step];
  if (!currentStep) return null;

  return (
    <section className="screen" data-screen="cooking" aria-label="Cooking">
      <div className="screen-content top">
        <div className="cook-header">
          <h2 className="cook-title">Готовим вместе</h2>
          <p className="cook-subtitle">{recipe.title} · {total} шагов</p>
        </div>

        <ServingsControl
          servings={servings}
          onDecrement={() => setServings(servings - 1)}
          onIncrement={() => setServings(servings + 1)}
        />

        <StepCard
          step={currentStep}
          recipeImage={recipe.image}
          ingredientsList={recipe.ingredientsList}
          baseServings={recipe.baseServings}
          servings={servings}
          index={step}
          total={total}
          isFirst={step === 0}
          isLast={step === total - 1}
          timerLeft={timerLeft}
          timerRunning={timerRunning}
          onBack={cooking.goBack}
          onNext={cooking.goNext}
          onStartPause={cooking.startPauseTimer}
          onResetTimer={cooking.resetTimer}
        />
      </div>
    </section>
  );
}
