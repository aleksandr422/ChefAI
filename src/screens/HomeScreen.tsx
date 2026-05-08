import { Floaters } from "@/components/Floaters/Floaters";
import { useNavigation } from "@core/hooks/useNavigation";

export function HomeScreen() {
  const { goTo } = useNavigation();
  return (
    <section className="screen" data-screen="home" aria-label="ChefAI Welcome">
      <Floaters />
      <div className="screen-content centered">
        <div className="logo" aria-hidden="true">
          <span>👨‍🍳</span>
        </div>

        <h1 className="title">ChefAI</h1>

        <p className="desc">
          Cook with what you have. Just enter your ingredients and ChefAI will
          suggest delicious meals in seconds.
        </p>

        <button className="cta" type="button" onClick={() => goTo("products")}>
          Start cooking
        </button>
      </div>
    </section>
  );
}
