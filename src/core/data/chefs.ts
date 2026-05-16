export interface ChefPreset {
  id: string;
  name: string;
  description: string;
  image: string;
}

export const CHEF_PRESETS: ChefPreset[] = [
  {
    id: "ren",
    name: "Рен",
    description: "Молодой азиатский шеф, любит точность и эксперименты",
    image: "/avatars/chef-1.png",
  },
  {
    id: "elena",
    name: "Елена",
    description: "Опытная шеф, готовит с душой и домашним подходом",
    image: "/avatars/chef-2.png",
  },
  {
    id: "yuki",
    name: "Юки",
    description: "Спокойная и внимательная, делится секретами азиатской кухни",
    image: "/avatars/chef-3.png",
  },
  {
    id: "andre",
    name: "Андре",
    description: "Современный шеф, любит сочетать классику с экспериментами",
    image: "/avatars/chef-4.png",
  },
  {
    id: "sofia",
    name: "София",
    description: "Тёплая, домашняя, всегда найдёт что приготовить",
    image: "/avatars/chef-5.png",
  },
  {
    id: "amanda",
    name: "Аманда",
    description: "Креативный шеф нового поколения, обожает фьюжн и неожиданные сочетания",
    image: "/avatars/chef-6.png",
  },
];
