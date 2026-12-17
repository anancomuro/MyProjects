
export type Genre = {
  id: number;
  name: string;
  slug: string;
  description: string;
  emoji: string;
  image: string;
};

export const genres: Genre[] = [
  {
    id: 1,
    name: "イタリアン",
    slug: "italian",
    description: "知る人ぞ知るイタリアン",
    emoji: "🍝",
    image: "/images/ItalianTop.jpg",
  },
  {
    id: 2,
    name: "居酒屋",
    slug: "japanese",
    description: "最高の一品料理と一緒に呑む",
    emoji: "🍶",
    image: "/images/IzaTop.jpg",
  },
  {
    id: 3,
    name: "中華",
    slug: "chinese",
    description: "本格派中華",
    emoji: "🥟",
    image: "/images/ChiTop.jpg",
  },
  {
    id: 4,
    name: "スパイスカレー",
    slug: "spice-curry",
    description: "1人でも楽しめるスパイスカレー",
    emoji: "🍛",
    image: "/images/Curry.jpg",
  },
  {
    id: 5,
    name: "Cafe",
    slug: "cafe",
    description: "コーヒーだけではない、スイーツや雰囲気も楽しめる",
    emoji: "☕",
    image: "/images/CafeTop.jpg",
  },
  {
    id: 6,
    name: "麺類",
    slug: "noodle",
    description: "確実にリピする麺屋さん",
    emoji: "🍜",
    image: "/images/NoodleTop.jpg",
  },  
  {
    id: 7,
    name: "スペイン",
    slug: "spanish",
    description: "aaa",
    emoji: "🇪🇸",
    image: "/images/spanish.jpg",
  },
];
