export type CategoryId =
  | "all"
  | "vegetables"
  | "fruits"
  | "dairy"
  | "meat"
  | "grains"
  | "spices"
  | "other"
  | "custom";

export interface Category {
  id: CategoryId;
  emoji: string;
  label: string;
}

export interface IngredientDef {
  id: string;       // lowercase name — used for recipe matching
  emoji: string;
  name: string;     // display name
  category: Exclude<CategoryId, "all" | "custom">;
}

export const CATEGORIES: Category[] = [
  { id: "all",        emoji: "🍽",  label: "Всё"        },
  { id: "vegetables", emoji: "🥬",  label: "Овощи"      },
  { id: "fruits",     emoji: "🍎",  label: "Фрукты"     },
  { id: "dairy",      emoji: "🥛",  label: "Молочка"    },
  { id: "meat",       emoji: "🍗",  label: "Мясо и рыба"},
  { id: "grains",     emoji: "🌾",  label: "Крупы"      },
  { id: "spices",     emoji: "🧂",  label: "Специи"     },
  { id: "other",      emoji: "🥫",  label: "Прочее"     },
];

function make(
  emoji: string,
  name: string,
  category: Exclude<CategoryId, "all" | "custom">,
): IngredientDef {
  return { id: name.toLowerCase(), emoji, name, category };
}

export const ALL_INGREDIENTS: IngredientDef[] = [
  // Vegetables
  make("🍅", "Помидор",    "vegetables"),
  make("🥒", "Огурец",     "vegetables"),
  make("🧅", "Лук",        "vegetables"),
  make("🧄", "Чеснок",     "vegetables"),
  make("🥕", "Морковь",    "vegetables"),
  make("🥔", "Картофель",  "vegetables"),
  make("🫑", "Перец",      "vegetables"),
  make("🍆", "Баклажан",   "vegetables"),
  make("🥬", "Капуста",    "vegetables"),
  make("🥦", "Брокколи",   "vegetables"),
  make("🌽", "Кукуруза",   "vegetables"),
  make("🍄", "Грибы",      "vegetables"),
  make("🥗", "Салат",      "vegetables"),
  make("🌿", "Базилик",    "vegetables"),
  make("🌿", "Укроп",      "vegetables"),
  make("🌿", "Петрушка",   "vegetables"),
  // Fruits
  make("🍎", "Яблоко",     "fruits"),
  make("🍌", "Банан",      "fruits"),
  make("🍋", "Лимон",      "fruits"),
  make("🍊", "Апельсин",   "fruits"),
  make("🍓", "Клубника",   "fruits"),
  make("🍇", "Виноград",   "fruits"),
  make("🥝", "Киви",       "fruits"),
  make("🍐", "Груша",      "fruits"),
  // Dairy
  make("🥚", "Яйца",              "dairy"),
  make("🧀", "Сыр",               "dairy"),
  make("🥛", "Молоко",            "dairy"),
  make("🧈", "Сливочное масло",   "dairy"),
  make("🥣", "Сметана",           "dairy"),
  make("🥣", "Йогурт",            "dairy"),
  make("🥣", "Творог",            "dairy"),
  make("🥛", "Сливки",            "dairy"),
  // Meat & fish
  make("🍗", "Курица",    "meat"),
  make("🥩", "Говядина",  "meat"),
  make("🥓", "Бекон",     "meat"),
  make("🍖", "Свинина",   "meat"),
  make("🌭", "Сосиски",   "meat"),
  make("🐟", "Рыба",      "meat"),
  make("🍤", "Креветки",  "meat"),
  make("🥫", "Тунец",     "meat"),
  // Grains
  make("🍚", "Рис",      "grains"),
  make("🍝", "Паста",    "grains"),
  make("🌾", "Гречка",   "grains"),
  make("🌾", "Овсянка",  "grains"),
  make("🌾", "Мука",     "grains"),
  make("🍞", "Хлеб",     "grains"),
  make("🌾", "Булгур",   "grains"),
  // Spices
  make("🧂", "Соль",               "spices"),
  make("🌶",  "Перец чёрный",      "spices"),
  make("🌶",  "Паприка",           "spices"),
  make("🧄", "Чесночный порошок",  "spices"),
  make("🌿", "Орегано",            "spices"),
  make("🌿", "Тимьян",             "spices"),
  make("🍃", "Лавровый лист",      "spices"),
  make("✨", "Карри",              "spices"),
  // Other
  make("🫒", "Оливковое масло",       "other"),
  make("🌻", "Подсолнечное масло",    "other"),
  make("🍯", "Мёд",                   "other"),
  make("🍫", "Шоколад",               "other"),
  make("🥜", "Орехи",                 "other"),
  make("🫘", "Фасоль",                "other"),
  make("🍅", "Томатная паста",        "other"),
  make("🥫", "Кокосовое молоко",      "other"),
];

// Default selection that matches existing recipes well
export const DEFAULT_ACTIVE_IDS: string[] = [
  "помидор", "яйца", "сыр", "чеснок", "базилик", "лук",
];
