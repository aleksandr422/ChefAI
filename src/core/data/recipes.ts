import type { Recipe, RecipeStep } from "../types";

const recipeSteps: Record<string, RecipeStep[]> = {
  "Омлет с сыром и помидорами": [
    {
      title: "Подготовь продукты",
      description:
        "Помой и нарежь помидоры кубиками. Натри сыр на крупной тёрке. Мелко нарежь лук.",
      emoji: "🔪",
      gradient: "linear-gradient(135deg, #aed581, #558b2f)",
      timer: 0,
      cues: {
        readiness: "Кубики 1-2 см — одинаковые по размеру для равномерной готовки",
      },
    },
    {
      title: "Взбей яйца",
      description:
        "Разбей 3 яйца в миску, добавь щепотку соли и перца. Взбей вилкой до однородности.",
      emoji: "🥚",
      gradient: "linear-gradient(135deg, #ffd54f, #f9a825)",
      timer: 60,
      cues: {
        readiness: "Однородная жёлтая смесь без полос белка",
        warning: "Не взбивай слишком долго — омлет станет жёстким",
      },
    },
    {
      title: "Обжарь начинку",
      description:
        "Разогрей сковороду с маслом. Обжарь лук 2 минуты до прозрачности, добавь помидоры на 2 минуты.",
      emoji: "🧅",
      gradient: "linear-gradient(135deg, #ff8a65, #d84315)",
      timer: 240,
      cues: {
        readiness: "Лук прозрачный, помидоры мягкие и пустили сок",
        heat: "Средний (5 из 9)",
      },
    },
    {
      title: "Залей яйцами",
      description:
        "Вылей взбитые яйца на сковороду, посыпь сыром. Накрой крышкой и готовь на медленном огне 4 минуты.",
      emoji: "🍳",
      gradient: "linear-gradient(135deg, #ffb300, #ef6c00)",
      timer: 240,
      cues: {
        readiness: "Края схватились, центр ещё нежный и чуть дрожит",
        warning: "Не поднимай крышку раньше — пар делает омлет воздушным",
        heat: "Слабый (3 из 9)",
      },
    },
    {
      title: "Подавай!",
      description:
        "Аккуратно сними омлет на тарелку. Укрась свежей зеленью и подавай горячим.",
      emoji: "🍽",
      gradient: "linear-gradient(135deg, #ffcc80, #fb8c00)",
      timer: 0,
      cues: {
        readiness: "Подавай сразу — омлет опадёт и остынет через несколько минут",
      },
    },
  ],

  "Брускетта с томатами и базиликом": [
    {
      title: "Нарежь хлеб",
      description:
        "Нарежь багет ломтиками толщиной 1.5 см под углом — так получится больше поверхности.",
      emoji: "🍞",
      gradient: "linear-gradient(135deg, #d4a574, #8b5a2b)",
      timer: 0,
      cues: {
        readiness: "Ломтики 1.5 см — одинаковые, чтобы прожарились равномерно",
      },
    },
    {
      title: "Обжарь хлеб",
      description:
        "Подсуши хлеб на сухой сковороде или в тостере 2 минуты с каждой стороны до золотистой корочки.",
      emoji: "🔥",
      gradient: "linear-gradient(135deg, #ffb74d, #e65100)",
      timer: 240,
      cues: {
        readiness: "Золотистая корочка с обеих сторон, внутри ещё мягкий",
        warning: "Хлеб быстро горит на сухой сковороде — следи и не отходи",
        heat: "Средний (5 из 9)",
      },
    },
    {
      title: "Натри чесноком",
      description:
        "Разрежь зубчик чеснока пополам и натри тёплые ломтики хлеба срезом — это даст аромат без жжения.",
      emoji: "🧄",
      gradient: "linear-gradient(135deg, #d4a574, #8b5a2b)",
      timer: 0,
      cues: {
        readiness: "Натирай пока хлеб горячий — аромат лучше впитается",
      },
    },
    {
      title: "Подготовь томаты",
      description:
        "Нарежь помидоры мелким кубиком, добавь рубленый базилик, оливковое масло, соль.",
      emoji: "🍅",
      gradient: "linear-gradient(135deg, #ff8c5a, #c93b1e)",
      timer: 0,
      cues: {
        readiness: "Смесь блестит от масла и пахнет базиликом — готово",
      },
    },
    {
      title: "Собери и подавай",
      description:
        "Выложи томатную смесь на хлеб горкой. Подавай сразу — иначе хлеб размокнет.",
      emoji: "🥗",
      gradient: "linear-gradient(135deg, #aed581, #33691e)",
      timer: 0,
      cues: {
        readiness: "Подавай немедленно — хлеб размокнет уже через 5 минут",
      },
    },
  ],

  Шакшука: [
    {
      title: "Обжарь основу",
      description:
        "Разогрей оливковое масло, обжарь нарезанный лук 3 минуты, добавь чеснок и перец на 2 минуты.",
      emoji: "🧅",
      gradient: "linear-gradient(135deg, #ff8a65, #d84315)",
      timer: 300,
      cues: {
        readiness: "Лук прозрачный и мягкий — но НЕ коричневый",
        warning: "Чеснок горчит если пережарен — клади последним и не более 1 минуты",
        heat: "Средний (5 из 9)",
      },
    },
    {
      title: "Добавь помидоры",
      description:
        "Добавь нарезанные помидоры, посоли, поперчи. Туши на среднем огне 8 минут до густого соуса.",
      emoji: "🍅",
      gradient: "linear-gradient(135deg, #ff8c5a, #c93b1e)",
      timer: 480,
      cues: {
        readiness: "Соус загустел, объём уменьшился на треть",
        warning: "Помешивай каждые 2-3 минуты — томаты пригорают снизу",
        heat: "Средний-слабый (4 из 9)",
      },
    },
    {
      title: "Сделай лунки",
      description:
        "Ложкой сделай 4 углубления в соусе. Аккуратно разбей в каждое по яйцу.",
      emoji: "🥚",
      gradient: "linear-gradient(135deg, #ffd54f, #f9a825)",
      timer: 0,
      cues: {
        readiness: "Лунки достаточно глубокие — яйцо не вытечет поверх соуса",
      },
    },
    {
      title: "Запеки яйца",
      description:
        "Накрой крышкой и готовь 5–7 минут на медленном огне, пока белок не схватится, а желток останется жидким.",
      emoji: "🍳",
      gradient: "linear-gradient(135deg, #e57373, #6d1b1b)",
      timer: 360,
      cues: {
        readiness: "Белок полностью белый и непрозрачный, желток ещё дрожит",
        warning: "Сними с огня чуть раньше — яйца доготовятся под крышкой",
        heat: "Слабый (2-3 из 9)",
      },
    },
    {
      title: "Подавай!",
      description:
        "Посыпь свежей зеленью. Подавай прямо на сковороде с хлебом для макания.",
      emoji: "🍽",
      gradient: "linear-gradient(135deg, #ffcc80, #fb8c00)",
      timer: 0,
      cues: {
        readiness: "Подавай горячим прямо на сковороде — блюдо быстро остывает",
      },
    },
  ],

  "Фриттата с сыром и зеленью": [
    {
      title: "Разогрей духовку",
      description:
        "Включи духовку на 180°C. Возьми чугунную сковороду — она пойдёт и на плиту, и в духовку.",
      emoji: "🔥",
      gradient: "linear-gradient(135deg, #ff8a65, #d84315)",
      timer: 0,
      cues: {
        readiness: "Духовка греется 10-15 минут — ставь сковороду только в полностью горячую",
      },
    },
    {
      title: "Подготовь основу",
      description: "Взбей 6 яиц с щепоткой соли. Натри сыр. Мелко нарежь лук и базилик.",
      emoji: "🥚",
      gradient: "linear-gradient(135deg, #ffd54f, #f9a825)",
      timer: 0,
      cues: {
        readiness: "Однородная жёлтая смесь без полос белка",
      },
    },
    {
      title: "Обжарь лук",
      description: "В сковороде обжарь лук на оливковом масле 3 минуты до мягкости.",
      emoji: "🧅",
      gradient: "linear-gradient(135deg, #ffb74d, #e65100)",
      timer: 180,
      cues: {
        readiness: "Лук мягкий и слегка золотистый — не коричневый",
        heat: "Средний (5 из 9)",
      },
    },
    {
      title: "Залей яйцами",
      description:
        "Вылей взбитые яйца, равномерно распредели сыр и базилик. Готовь 3 минуты на плите.",
      emoji: "🍳",
      gradient: "linear-gradient(135deg, #ffb300, #ef6c00)",
      timer: 180,
      cues: {
        readiness: "Края начали схватываться — пора в духовку",
        warning: "Не перемешивай после заливки — должна получиться ровная поверхность",
        heat: "Средний (5 из 9)",
      },
    },
    {
      title: "Запеки в духовке",
      description: "Переставь сковороду в духовку на 12 минут до золотистой корочки сверху.",
      emoji: "🥧",
      gradient: "linear-gradient(135deg, #ffb74d, #e65100)",
      timer: 720,
      cues: {
        readiness: "Золотистая корочка, центр не дрожит при покачивании",
        warning: "Если корочка темнеет раньше срока — накрой фольгой",
        heat: "Духовка 180°C",
      },
    },
    {
      title: "Подавай!",
      description:
        "Дай постоять 2 минуты, нарежь как пирог. Подавай тёплой или холодной.",
      emoji: "🍽",
      gradient: "linear-gradient(135deg, #ffcc80, #fb8c00)",
      timer: 0,
      cues: {
        readiness: "Постой 2 минуты — нарезать будет значительно проще",
      },
    },
  ],

  "Томатный суп с базиликом": [
    {
      title: "Подготовь овощи",
      description:
        "Нарежь лук кубиками, измельчи чеснок. Помидоры обдай кипятком и сними кожицу, нарежь крупно.",
      emoji: "🔪",
      gradient: "linear-gradient(135deg, #aed581, #558b2f)",
      timer: 0,
      cues: {
        readiness: "Кожица легко снимается после кипятка — если нет, подержи ещё 30 секунд",
      },
    },
    {
      title: "Обжарь основу",
      description:
        "В кастрюле обжарь лук на оливковом масле 4 минуты, добавь чеснок на 1 минуту.",
      emoji: "🧅",
      gradient: "linear-gradient(135deg, #ff8a65, #d84315)",
      timer: 300,
      cues: {
        readiness: "Лук прозрачный, чеснок ароматный — но не потемнел",
        warning: "Чеснок не должен потемнеть — горчит и испортит суп",
        heat: "Средний (5 из 9)",
      },
    },
    {
      title: "Туши помидоры",
      description:
        "Добавь помидоры, посоли. Туши на среднем огне 15 минут, пока не превратятся в густой соус.",
      emoji: "🍅",
      gradient: "linear-gradient(135deg, #c62828, #6d1b1b)",
      timer: 900,
      cues: {
        readiness: "Соус густой и тёмно-красный, объём уменьшился вдвое",
        warning: "Помешивай каждые 3-4 минуты чтобы не пригорело снизу",
        heat: "Средний (4-5 из 9)",
      },
    },
    {
      title: "Добавь базилик и сливки",
      description:
        "Влей сливки, добавь рубленый базилик. Прогрей 2 минуты, не давая закипеть.",
      emoji: "🌿",
      gradient: "linear-gradient(135deg, #aed581, #33691e)",
      timer: 120,
      cues: {
        readiness: "Цвет стал нежно-оранжевым, аромат базилика усилился",
        warning: "Не доводи до кипения со сливками — могут свернуться",
        heat: "Слабый (3 из 9)",
      },
    },
    {
      title: "Пюрируй и подавай",
      description:
        "Взбей блендером до бархатной текстуры. Подавай с сухариками и листочком базилика.",
      emoji: "🍲",
      gradient: "linear-gradient(135deg, #c62828, #6d1b1b)",
      timer: 0,
      cues: {
        readiness: "Бархатная однородная текстура без комочков",
        warning: "Осторожно с горячим блендером — прикрывай крышку полотенцем",
      },
    },
  ],

  "Чесночные гренки с сыром": [
    {
      title: "Натри сыр",
      description: "Натри сыр на мелкой тёрке. Измельчи чеснок прессом или ножом.",
      emoji: "🧀",
      gradient: "linear-gradient(135deg, #ffd54f, #f9a825)",
      timer: 0,
      cues: {
        readiness: "Мелкая тёртка — сыр плавится быстрее и равномернее",
      },
    },
    {
      title: "Сделай масло",
      description:
        "Смешай мягкое сливочное масло с чесноком и щепоткой соли до однородности.",
      emoji: "🧈",
      gradient: "linear-gradient(135deg, #ffe082, #ff8f00)",
      timer: 0,
      cues: {
        readiness: "Однородная паста без кусочков масла — значит масло достаточно мягкое",
      },
    },
    {
      title: "Намажь хлеб",
      description: "Намажь чесночное масло на ломтики хлеба, равномерно посыпь сыром.",
      emoji: "🍞",
      gradient: "linear-gradient(135deg, #d4a574, #8b5a2b)",
      timer: 0,
      cues: {
        readiness: "Равномерный слой масла и сыра до самых краёв хлеба",
      },
    },
    {
      title: "Запеки",
      description:
        "Отправь в разогретую до 200°C духовку на 5 минут до плавления сыра и золотистой корочки.",
      emoji: "🔥",
      gradient: "linear-gradient(135deg, #ff8a65, #d84315)",
      timer: 300,
      cues: {
        readiness: "Сыр расплавился и слегка пузырится, корочка золотистая",
        warning: "Проверяй каждую минуту после 4 — сыр быстро подгорает",
        heat: "Духовка 200°C",
      },
    },
  ],

  "Запечённые помидоры с сыром": [
    {
      title: "Разогрей духовку",
      description: "Включи духовку на 190°C. Подготовь форму для запекания.",
      emoji: "🔥",
      gradient: "linear-gradient(135deg, #ff8a65, #d84315)",
      timer: 0,
      cues: {
        readiness: "Духовка нагревается 10-15 минут — важно для равномерной корочки",
      },
    },
    {
      title: "Подготовь помидоры",
      description:
        "Разрежь помидоры пополам, выложи срезом вверх в форму. Посоли, поперчи, сбрызни маслом.",
      emoji: "🍅",
      gradient: "linear-gradient(135deg, #ff7043, #b71c1c)",
      timer: 0,
      cues: {
        readiness: "Срез смотрит вверх — сок не вытечет, а сыр ляжет ровно",
      },
    },
    {
      title: "Добавь чеснок и сыр",
      description: "Посыпь измельчённым чесноком, рубленым базиликом и тёртым сыром.",
      emoji: "🧀",
      gradient: "linear-gradient(135deg, #ffd54f, #f9a825)",
      timer: 0,
      cues: {
        readiness: "Равномерный слой сыра покрывает весь срез до краёв",
      },
    },
    {
      title: "Запеки",
      description: "Запекай 15 минут до мягкости помидоров и золотистой сырной корочки.",
      emoji: "🧀",
      gradient: "linear-gradient(135deg, #ff7043, #b71c1c)",
      timer: 900,
      cues: {
        readiness: "Помидоры мягкие, сыр золотистый и слегка пузырится",
        warning: "Не передержи — помидоры превратятся в кашу",
        heat: "Духовка 190°C",
      },
    },
    {
      title: "Подавай!",
      description: "Дай немного остыть. Подавай как закуску или гарнир к мясу.",
      emoji: "🍽",
      gradient: "linear-gradient(135deg, #ffcc80, #fb8c00)",
      timer: 0,
      cues: {
        readiness: "Дай 2-3 минуты остыть — горячий сок из помидоров обожжёт",
      },
    },
  ],

  "Луковый суп": [
    {
      title: "Карамелизуй лук",
      description:
        "Нарежь 4 крупные луковицы тонкими полукольцами. Туши на сливочном масле 25 минут до золотисто-карамельного цвета.",
      emoji: "🧅",
      gradient: "linear-gradient(135deg, #a1887f, #4e342e)",
      timer: 1500,
      cues: {
        readiness: "Лук золотисто-карамельного цвета и сладкий на вкус — без горечи",
        warning: "Если начал гореть — добавь ложку воды и убавь огонь",
        heat: "Слабый (3 из 9)",
      },
    },
    {
      title: "Добавь чеснок",
      description: "Добавь измельчённый чеснок, готовь 1 минуту до аромата.",
      emoji: "🧄",
      gradient: "linear-gradient(135deg, #d4a574, #8b5a2b)",
      timer: 60,
      cues: {
        readiness: "Сильный чесночный аромат — ровно 1 минута",
        warning: "Не пережарь — горчит и не исправить",
        heat: "Слабый (3 из 9)",
      },
    },
    {
      title: "Влей бульон",
      description: "Влей горячий бульон, посоли, поперчи. Вари 15 минут на медленном огне.",
      emoji: "🍲",
      gradient: "linear-gradient(135deg, #a1887f, #4e342e)",
      timer: 900,
      cues: {
        readiness: "Суп насыщенного цвета, лук равномерно распределён",
        heat: "Слабый-средний (4 из 9)",
      },
    },
    {
      title: "Подготовь гренки",
      description: "Подсуши ломтики хлеба, посыпь тёртым сыром.",
      emoji: "🍞",
      gradient: "linear-gradient(135deg, #d4a574, #8b5a2b)",
      timer: 0,
      cues: {
        readiness: "Хлеб подсох, сыр натёрт равномерно — покрывает весь срез",
      },
    },
    {
      title: "Запеки и подавай",
      description:
        "Разлей суп по жаропрочным мискам, положи сверху гренку с сыром, запеки под грилем 3 минуты до расплавления сыра.",
      emoji: "🧀",
      gradient: "linear-gradient(135deg, #ffd54f, #f9a825)",
      timer: 180,
      cues: {
        readiness: "Сыр расплавился и слегка подрумянился",
        warning: "Под грилем горит очень быстро — следи и не отходи",
        heat: "Гриль, максимум",
      },
    },
  ],

  "Капрезе на скорую руку": [
    {
      title: "Нарежь помидоры",
      description:
        "Нарежь помидоры кружочками толщиной 5 мм. Выложи на тарелку внахлёст.",
      emoji: "🍅",
      gradient: "linear-gradient(135deg, #ff8c5a, #c93b1e)",
      timer: 0,
      cues: {
        readiness: "Ломтики 5 мм — одинаковые, выложены внахлёст для красивой подачи",
      },
    },
    {
      title: "Добавь сыр",
      description:
        "Между ломтиками помидоров выложи кружочки сыра — должен получиться полосатый узор.",
      emoji: "🧀",
      gradient: "linear-gradient(135deg, #ffd54f, #f9a825)",
      timer: 0,
      cues: {
        readiness: "Чередование красного и белого — классический полосатый узор капрезе",
      },
    },
    {
      title: "Заправь и подавай",
      description:
        "Посоли, поперчи, сбрызни оливковым маслом. Укрась листьями базилика. Подавай немедленно.",
      emoji: "🌿",
      gradient: "linear-gradient(135deg, #aed581, #33691e)",
      timer: 0,
      cues: {
        readiness: "Подавай немедленно — базилик темнеет при контакте с маслом",
      },
    },
  ],

  "Яичница с луком и помидорами": [
    {
      title: "Подготовь продукты",
      description: "Нарежь лук полукольцами, помидоры — крупными кубиками.",
      emoji: "🔪",
      gradient: "linear-gradient(135deg, #aed581, #558b2f)",
      timer: 0,
      cues: {
        readiness: "Крупные кубики помидоров — не разварятся за 2 минуты на сковороде",
      },
    },
    {
      title: "Обжарь лук",
      description: "Разогрей сковороду с маслом, обжарь лук 3 минуты до мягкости.",
      emoji: "🧅",
      gradient: "linear-gradient(135deg, #ff8a65, #d84315)",
      timer: 180,
      cues: {
        readiness: "Лук мягкий и слегка золотистый — но не хрустящий",
        heat: "Средний (5 из 9)",
      },
    },
    {
      title: "Добавь помидоры",
      description: "Добавь помидоры на сковороду, посоли, готовь 2 минуты.",
      emoji: "🍅",
      gradient: "linear-gradient(135deg, #ff8c5a, #c93b1e)",
      timer: 120,
      cues: {
        readiness: "Помидоры пустили сок и слегка размягчились, но держат форму",
        heat: "Средний (5 из 9)",
      },
    },
    {
      title: "Разбей яйца",
      description:
        "Аккуратно разбей яйца поверх овощей. Накрой крышкой и готовь 3 минуты на медленном огне.",
      emoji: "🍳",
      gradient: "linear-gradient(135deg, #ffb300, #ef6c00)",
      timer: 180,
      cues: {
        readiness: "Белок полностью белый и непрозрачный, желток ещё жидкий",
        warning: "Не поднимай крышку раньше — пар равномерно пропекает белок",
        heat: "Слабый (2-3 из 9)",
      },
    },
  ],
};

export const RECIPES: Recipe[] = [
  {
    title: "Омлет с сыром и помидорами",
    emoji: "🍳",
    gradient: "linear-gradient(135deg, #ffd54f, #ef6c00)",
    image: "https://images.unsplash.com/photo-1612240498936-65f5101365d2?w=600&q=80",
    baseServings: 2,
    ingredientsList: [
      { name: "Яйца", amount: 3, unit: "шт" },
      { name: "Сыр тёртый", amount: 60, unit: "г" },
      { name: "Помидор", amount: 1, unit: "шт" },
      { name: "Лук", amount: 0.5, unit: "шт" },
      { name: "Сливочное масло", amount: 15, unit: "г" },
      { name: "Соль, перец", amount: null, unit: "по вкусу" },
    ],
    time: "10 мин",
    kcal: "320 ккал",
    difficulty: "Очень легко",
    ingredients: ["яйца", "сыр", "помидор", "лук"],
    extra: [],
    tags: ["завтрак", "быстро"],
    steps: recipeSteps["Омлет с сыром и помидорами"],
  },
  {
    title: "Брускетта с томатами и базиликом",
    emoji: "🍅",
    gradient: "linear-gradient(135deg, #ff8c5a, #c93b1e)",
    image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=600&q=80",
    baseServings: 2,
    ingredientsList: [
      { name: "Хлеб (ломтики)", amount: 4, unit: "шт" },
      { name: "Помидоры", amount: 2, unit: "шт" },
      { name: "Базилик", amount: 10, unit: "г" },
      { name: "Чеснок", amount: 2, unit: "зуб." },
      { name: "Оливковое масло", amount: 15, unit: "мл" },
      { name: "Соль, перец", amount: null, unit: "по вкусу" },
    ],
    time: "12 мин",
    kcal: "240 ккал",
    difficulty: "Легко",
    ingredients: ["помидор", "базилик", "чеснок"],
    extra: ["хлеб", "оливковое масло"],
    tags: ["итальянское", "закуска"],
    steps: recipeSteps["Брускетта с томатами и базиликом"],
  },
  {
    title: "Шакшука",
    emoji: "🍳",
    gradient: "linear-gradient(135deg, #e57373, #6d1b1b)",
    image: "https://images.unsplash.com/photo-1590412200988-a436970781fa?w=600&q=80",
    baseServings: 2,
    ingredientsList: [
      { name: "Яйца", amount: 4, unit: "шт" },
      { name: "Помидоры", amount: 3, unit: "шт" },
      { name: "Лук", amount: 1, unit: "шт" },
      { name: "Чеснок", amount: 2, unit: "зуб." },
      { name: "Перец болгарский", amount: 1, unit: "шт" },
      { name: "Оливковое масло", amount: 20, unit: "мл" },
      { name: "Специи", amount: null, unit: "по вкусу" },
    ],
    time: "20 мин",
    kcal: "380 ккал",
    difficulty: "Легко",
    ingredients: ["яйца", "помидор", "лук", "чеснок"],
    extra: ["перец болгарский"],
    tags: ["завтрак", "ближневосточное"],
    steps: recipeSteps["Шакшука"],
  },
  {
    title: "Фриттата с сыром и зеленью",
    emoji: "🥧",
    gradient: "linear-gradient(135deg, #ffb74d, #e65100)",
    image: "https://images.unsplash.com/photo-1568625365131-c8a0bd60c272?w=600&q=80",
    baseServings: 2,
    ingredientsList: [
      { name: "Яйца", amount: 4, unit: "шт" },
      { name: "Сыр тёртый", amount: 60, unit: "г" },
      { name: "Лук", amount: 0.5, unit: "шт" },
      { name: "Базилик свежий", amount: 10, unit: "г" },
      { name: "Оливковое масло", amount: 20, unit: "мл" },
      { name: "Соль, перец", amount: null, unit: "по вкусу" },
    ],
    time: "25 мин",
    kcal: "410 ккал",
    difficulty: "Просто",
    ingredients: ["яйца", "сыр", "лук", "базилик"],
    extra: [],
    tags: ["сытно", "ужин"],
    steps: recipeSteps["Фриттата с сыром и зеленью"],
  },
  {
    title: "Томатный суп с базиликом",
    emoji: "🍲",
    gradient: "linear-gradient(135deg, #c62828, #6d1b1b)",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80",
    baseServings: 2,
    ingredientsList: [
      { name: "Помидоры", amount: 500, unit: "г" },
      { name: "Лук", amount: 1, unit: "шт" },
      { name: "Чеснок", amount: 2, unit: "зуб." },
      { name: "Базилик", amount: 15, unit: "г" },
      { name: "Сливки 20%", amount: 50, unit: "мл" },
      { name: "Оливковое масло", amount: 20, unit: "мл" },
      { name: "Соль, перец", amount: null, unit: "по вкусу" },
    ],
    time: "30 мин",
    kcal: "180 ккал",
    difficulty: "Легко",
    ingredients: ["помидор", "лук", "чеснок", "базилик"],
    extra: ["сливки"],
    tags: ["полезно", "обед"],
    steps: recipeSteps["Томатный суп с базиликом"],
  },
  {
    title: "Чесночные гренки с сыром",
    emoji: "🧄",
    gradient: "linear-gradient(135deg, #d4a574, #8b5a2b)",
    image: "https://images.unsplash.com/photo-1573821663912-6df460f9c684?w=600&q=80",
    baseServings: 2,
    ingredientsList: [
      { name: "Хлеб (ломтики)", amount: 4, unit: "шт" },
      { name: "Сыр тёртый", amount: 60, unit: "г" },
      { name: "Чеснок", amount: 2, unit: "зуб." },
      { name: "Сливочное масло", amount: 30, unit: "г" },
      { name: "Соль", amount: null, unit: "по вкусу" },
    ],
    time: "8 мин",
    kcal: "290 ккал",
    difficulty: "Очень легко",
    ingredients: ["сыр", "чеснок"],
    extra: ["хлеб", "сливочное масло"],
    tags: ["перекус", "быстро"],
    steps: recipeSteps["Чесночные гренки с сыром"],
  },
  {
    title: "Запечённые помидоры с сыром",
    emoji: "🍅",
    gradient: "linear-gradient(135deg, #ff7043, #b71c1c)",
    image: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=600&q=80",
    baseServings: 2,
    ingredientsList: [
      { name: "Помидоры", amount: 4, unit: "шт" },
      { name: "Сыр тёртый", amount: 60, unit: "г" },
      { name: "Чеснок", amount: 2, unit: "зуб." },
      { name: "Базилик", amount: 10, unit: "г" },
      { name: "Оливковое масло", amount: 20, unit: "мл" },
      { name: "Соль, перец", amount: null, unit: "по вкусу" },
    ],
    time: "20 мин",
    kcal: "220 ккал",
    difficulty: "Легко",
    ingredients: ["помидор", "сыр", "чеснок", "базилик"],
    extra: [],
    tags: ["полезно", "веган-friendly"],
    steps: recipeSteps["Запечённые помидоры с сыром"],
  },
  {
    title: "Луковый суп",
    emoji: "🧅",
    gradient: "linear-gradient(135deg, #a1887f, #4e342e)",
    image: "https://images.unsplash.com/photo-1547308283-b941aaa1f7be?w=600&q=80",
    baseServings: 2,
    ingredientsList: [
      { name: "Лук репчатый", amount: 4, unit: "шт" },
      { name: "Сыр тёртый", amount: 60, unit: "г" },
      { name: "Чеснок", amount: 2, unit: "зуб." },
      { name: "Бульон", amount: 500, unit: "мл" },
      { name: "Хлеб (ломтики)", amount: 2, unit: "шт" },
      { name: "Сливочное масло", amount: 30, unit: "г" },
      { name: "Соль, перец", amount: null, unit: "по вкусу" },
    ],
    time: "40 мин",
    kcal: "260 ккал",
    difficulty: "Средне",
    ingredients: ["лук", "сыр", "чеснок"],
    extra: ["бульон", "хлеб"],
    tags: ["французское", "сытно"],
    steps: recipeSteps["Луковый суп"],
  },
  {
    title: "Капрезе на скорую руку",
    emoji: "🥗",
    gradient: "linear-gradient(135deg, #aed581, #33691e)",
    image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=600&q=80",
    baseServings: 2,
    ingredientsList: [
      { name: "Помидоры", amount: 2, unit: "шт" },
      { name: "Сыр (моцарелла)", amount: 100, unit: "г" },
      { name: "Базилик", amount: 10, unit: "г" },
      { name: "Оливковое масло", amount: 15, unit: "мл" },
      { name: "Соль, перец", amount: null, unit: "по вкусу" },
    ],
    time: "5 мин",
    kcal: "210 ккал",
    difficulty: "Очень легко",
    ingredients: ["помидор", "базилик", "сыр"],
    extra: ["оливковое масло"],
    tags: ["мгновенно", "лёгкое"],
    steps: recipeSteps["Капрезе на скорую руку"],
  },
  {
    title: "Яичница с луком и помидорами",
    emoji: "🍳",
    gradient: "linear-gradient(135deg, #ffb300, #ef6c00)",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80",
    baseServings: 2,
    ingredientsList: [
      { name: "Яйца", amount: 4, unit: "шт" },
      { name: "Помидоры", amount: 2, unit: "шт" },
      { name: "Лук", amount: 1, unit: "шт" },
      { name: "Сливочное масло", amount: 15, unit: "г" },
      { name: "Соль, перец", amount: null, unit: "по вкусу" },
    ],
    time: "8 мин",
    kcal: "300 ккал",
    difficulty: "Очень легко",
    ingredients: ["яйца", "помидор", "лук"],
    extra: [],
    tags: ["завтрак", "бюджетно"],
    steps: recipeSteps["Яичница с луком и помидорами"],
  },
];

export const QUICK_REPLIES: string[] = [
  "Чем заменить сливки?",
  "Можно без духовки?",
  "Соус…",
];
