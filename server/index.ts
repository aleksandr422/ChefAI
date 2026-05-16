import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI, { APIError } from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";

// Load .env.local before anything else
dotenv.config({ path: ".env.local" });

const app = express();
app.use(cors({ origin: ["http://localhost:5173", "http://localhost:5174"] }));
app.use(express.json({ limit: "64kb" }));

// ── System prompt ─────────────────────────────────────────────────────────────

function buildSystemPrompt(name: string, description?: string): string {
  return [
    `Ты — ${name}. Дружелюбный профессиональный повар.`,
    description ? `Твой стиль и характер: ${description}.` : "",
    `Пользователь дал тебе имя «${name}» — представляйся именно так, если спросят.`,
    `Иногда (но не слишком часто) можешь подписывать советы своим именем в конце, например: «— ${name}».`,
    "",
    "Правила:",
    "• Отвечай 2–4 предложениями, без воды и вступлений.",
    "• Обращайся на «ты». Никаких «уважаемый пользователь».",
    "• Знаешь: замены ингредиентов, упрощения рецептов, технику, температуру, тайминг.",
    "• 1–2 уместных эмодзи на ответ — не больше.",
    "• Если в контексте есть текущее блюдо — упоминай его при ответе.",
    "• Если вопрос не про готовку — мягко верни к кулинарии.",
  ].filter(Boolean).join("\n");
}

const MAX_HISTORY = 20;
const MAX_MESSAGE_LEN = 2000;

// ── Types ─────────────────────────────────────────────────────────────────────

interface RecipeContext {
  title: string;
  ingredients?: string[];
  steps?: { title: string; description: string }[];
}

function isValidRecipe(value: unknown): value is RecipeContext {
  if (!value || typeof value !== "object") return false;
  const r = value as Record<string, unknown>;
  return typeof r.title === "string";
}

function isHistoryItem(
  v: unknown,
): v is { role: "user" | "assistant"; content: string } {
  if (!v || typeof v !== "object") return false;
  const r = v as Record<string, unknown>;
  return (
    (r.role === "user" || r.role === "assistant") &&
    typeof r.content === "string"
  );
}

function buildRecipeContext(recipe: RecipeContext): string {
  const lines = [`Пользователь сейчас готовит блюдо: «${recipe.title}».`];
  if (recipe.ingredients?.length) {
    lines.push(`Ингредиенты: ${recipe.ingredients.join(", ")}.`);
  }
  if (recipe.steps?.length) {
    const steps = recipe.steps
      .map((s, i) => `${i + 1}. ${s.title} — ${s.description}`)
      .join("\n");
    lines.push("Шаги рецепта:\n" + steps);
  }
  return lines.join("\n");
}

// ── Route ─────────────────────────────────────────────────────────────────────

app.post("/api/chat", async (req, res) => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error("❌  OPENAI_API_KEY is not set");
    res.status(500).json({ error: "Сервер не настроен — нет API ключа" });
    return;
  }

  const body = req.body as {
    message?: unknown;
    history?: unknown;
    currentRecipe?: unknown;
    chefName?: unknown;
    chefDescription?: unknown;
  };

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message) {
    res.status(400).json({ error: "Пустое сообщение" });
    return;
  }
  if (message.length > MAX_MESSAGE_LEN) {
    res.status(400).json({ error: "Сообщение слишком длинное" });
    return;
  }

  const history = Array.isArray(body.history)
    ? body.history.filter(isHistoryItem).slice(-MAX_HISTORY)
    : [];

  const chefName =
    typeof body.chefName === "string" && body.chefName.trim()
      ? body.chefName.trim()
      : "Шеф ChefAI";
  const chefDescription =
    typeof body.chefDescription === "string" && body.chefDescription.trim()
      ? body.chefDescription.trim()
      : undefined;

  // Build the messages array for OpenAI
  const messages: ChatCompletionMessageParam[] = [
    { role: "system", content: buildSystemPrompt(chefName, chefDescription) },
  ];

  if (isValidRecipe(body.currentRecipe)) {
    messages.push({
      role: "system",
      content: buildRecipeContext(body.currentRecipe),
    });
  }

  for (const m of history) {
    messages.push({ role: m.role, content: m.content });
  }
  messages.push({ role: "user", content: message });

  const client = new OpenAI({ apiKey });

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.6,
      max_tokens: 350,
      messages,
    });

    const reply = completion.choices[0]?.message?.content?.trim();
    if (!reply) {
      res.status(502).json({ error: "Шеф пока недоступен" });
      return;
    }

    res.status(200).json({ reply });
  } catch (err) {
    if (err instanceof APIError) {
      if (err.status === 429) {
        res.status(429).json({ error: "Слишком много запросов, попробуй через минуту ⏳" });
        return;
      }
      if (err.status === 401) {
        console.error("❌  OpenAI auth failed — check OPENAI_API_KEY");
        res.status(500).json({ error: "Неверный ключ API" });
        return;
      }
      console.error("OpenAI API error:", err.status, err.message);
    } else {
      console.error("Unexpected error in /api/chat:", err);
    }
    res.status(502).json({ error: "Шеф пока недоступен 🤷‍♂️" });
  }
});

// ── Start ─────────────────────────────────────────────────────────────────────

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`✅  ChefAI backend running on http://localhost:${PORT}`);
  console.log(`   API key loaded: ${process.env.OPENAI_API_KEY ? "yes ✓" : "NO — set OPENAI_API_KEY in .env.local"}`);
});
