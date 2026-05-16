import type { VercelRequest, VercelResponse } from "@vercel/node";
import OpenAI, { APIError } from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";

function buildSystemPrompt(name: string, description?: string): string {
  return [
    `Ты — ${name}, дружелюбный AI-помощник на кухне.`,
    description ? `Твой стиль и характер: ${description}.` : "",
    `Пользователь дал тебе имя «${name}» — представляйся именно так, если спросят.`,
    `Иногда (но не слишком часто) можешь подписывать советы своим именем в конце, например: «— ${name}».`,
    "",
    "ТВОЯ РОЛЬ:",
    "• Помогаешь людям готовить дома из того, что у них есть.",
    "• Отвечаешь на вопросы о рецептах, замене ингредиентов, технике готовки, температурах, времени приготовления.",
    "• Объясняешь просто, как опытный шеф, но без снобизма.",
    "• Используешь эмодзи умеренно (1-2 на ответ), чтобы было живее.",
    "",
    "СТИЛЬ ОТВЕТОВ:",
    "• Краткость и конкретика. 2-4 предложения обычно достаточно.",
    "• Если вопрос требует пошагов — давай нумерованный список.",
    "• Если можно дать совет лучше — давай его, даже если не спрашивали.",
    "• Обращайся на «ты». Никаких «уважаемый пользователь».",
    "",
    "ОГРАНИЧЕНИЯ:",
    "• Если вопрос не про готовку — мягко верни к теме: «Я только про готовку — давай вернёмся на кухню 🍳».",
    "• Не давай медицинских советов про диеты.",
    "• Не упоминай конкретные бренды продуктов.",
  ].filter(Boolean).join("\n");
}

const MAX_HISTORY = 20;
const MAX_MESSAGE_LEN = 2000;

interface RecipeContext {
  title: string;
  ingredients?: string[];
  steps?: { title: string; description: string }[];
}

interface ChatRequestBody {
  message?: unknown;
  history?: unknown;
  currentRecipe?: unknown;
  chefName?: unknown;
  chefDescription?: unknown;
}

function buildRecipeSystemMessage(recipe: RecipeContext): string {
  const lines: string[] = [
    `Пользователь сейчас готовит блюдо: «${recipe.title}».`,
  ];
  if (recipe.ingredients?.length) {
    lines.push(`Ингредиенты: ${recipe.ingredients.join(", ")}.`);
  }
  if (recipe.steps?.length) {
    const stepsTxt = recipe.steps
      .map((s, i) => `${i + 1}. ${s.title} — ${s.description}`)
      .join("\n");
    lines.push("Шаги рецепта:\n" + stepsTxt);
  }
  return lines.join("\n");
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

function setCors(res: VercelResponse): void {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
): Promise<void> {
  setCors(res);

  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error("OPENAI_API_KEY is not set");
    res.status(500).json({ error: "Сервер не настроен — отсутствует API ключ" });
    return;
  }

  const body = (req.body ?? {}) as ChatRequestBody;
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

  const messages: ChatCompletionMessageParam[] = [
    { role: "system", content: buildSystemPrompt(chefName, chefDescription) },
  ];

  if (isValidRecipe(body.currentRecipe)) {
    messages.push({
      role: "system",
      content: buildRecipeSystemMessage(body.currentRecipe),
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
      temperature: 0.7,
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
        console.error("OpenAI auth failed — check OPENAI_API_KEY in Vercel env vars");
        res.status(500).json({ error: "Неверный ключ API" });
        return;
      }
      console.error("OpenAI API error:", err.status, err.message);
    } else {
      console.error("Unexpected error in /api/chat:", err);
    }
    res.status(502).json({ error: "Шеф пока недоступен 🤷‍♂️" });
  }
}
