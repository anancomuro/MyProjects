export type Restaurant = {
  id: number;
  genreId: number;
  name: string;
  description: string;
  image: string;
  label: string;

  date?: string;
  tags?: string[];
  intro?: string;

  sections?: {
    heading: string;
    paragraphs: string[];
    image?: string;
    imageCaption?: string;
  }[];

  exteriorImage?: string;
  exteriorCaption?: string;
};

export const recRestaurants: Restaurant[] = [
  // Homeにも表示するおすすめ店舗
{
  id: 1,
  genreId: 1,
  name: "サカバダアレグロ",
  description: "大阪にある隠れ家的なイタリアンレストラン",
  image: "/images/ItaPasta.jpg",
  label: "大阪, 裏なんば",

  date: "2026.12.14",
  tags: ["イタリアン", "パスタ", "隠れ家"],

  intro:
    "落ち着いた雰囲気の店内で、本格的なイタリア料理を楽しめるお店です。今回は特におすすめしたいメニューを紹介します。",

  // おすすめメニュー
  sections: [
    {
      heading: "自家製パスタ",
      paragraphs: [
        "こちらのお店でぜひ食べてほしいのが、自家製パスタです。",
        "もちもちとした食感のパスタに、濃厚なソースがよく絡みます。",
      ],
      image: "/images/ItaPasta2.jpg",
      imageCaption: "自慢の自家製ペペロンチーノ",
    },
    {
      heading: "一品料理",
      paragraphs: [
        "どれを食べても美味しい",
        "創作居酒屋ならではのおいしさを楽しめます。",
      ],
      image: "/images/Ita11.jpg",
      imageCaption: "鴨ネギ",
    },
  ],

  // 店舗外観
  exteriorImage: "/images/Ita.jpg",
  exteriorCaption: "お店の入口。おしゃれな雰囲気が印象的です。",
},
  {
    id: 2,
    genreId: 3,//中華
    name: "中華一創",
    description: "地元で長く愛されている本格中華料理店。",
    image: "/images/Chi.jpg",
    label: "大阪, 摂津",
  },
  {
    id: 3,
    genreId: 4,//カレー
    name: "Spice a Curry",
    description: "どこのカレー屋さんにも負けない強いこだわりをもった店主が営むお店。",
    image: "/images/Curry1.jpg",
    label: "兵庫, 元町",
  },

  // 以下はジャンルページだけに表示する店舗
    {
    id: 4,
    genreId: 1,
    name: "ワインの店 doudou",
    description: "店舗の紹介文。",
    image: "/images/ItadoudouPasta2.jpg",
    label: "大阪, 十三",
    date: "2026.12.14",
    tags: ["イタリアン", "パスタ", "隠れ家"],
    intro:
    "落ち着いた雰囲気の店内で、本格的なイタリア料理を楽しめるお店です。今回は特におすすめしたいメニューを紹介します。",

  // おすすめメニュー
  sections: [
    {
      heading: "自家製パスタ",
      paragraphs: [
        "こちらのお店でぜひ食べてほしいのが、自家製パスタです。",
        "もちもちとした食感のパスタに、濃厚なソースがよく絡みます。",
      ],
      image: "/images/ItadoudouPasta1.jpg",
      imageCaption: "パセリとベーコンのペペロンチーノ",
    },
    {
      heading: "盛り合わせ",
      paragraphs: [
        "どれを食べようか。",
        "お洒落な店内で、色んな前菜をつまみながらおいしさを楽しめます。",
      ],
      image: "/images/Itadoudou1.jpg",
      imageCaption: "前菜の盛り合わせプレート",
  },
],
  // 店舗外観
  exteriorImage: "/images/Itadoudou.jpg",
  exteriorCaption: "お店の入口。おしゃれな雰囲気が印象的です。",
},
  
    {
    id: 9,
    genreId: 4,
    name: "Spice Curry nidomi",
    description: " 超コスパが良く、どのルーを食べても間違いない",
    image: "/images/Curry6.jpg",
    label: "Osaka",
  },
      {
    id: 5,
    genreId: 2,//居酒屋
    name: "裏なんば酒場 魚伝",
    description: "美味しい",
    image: "/images/Iza1.jpg",
    label: "大阪, 裏なんば",
    date: "2026.12.14",
    tags: ["お洒落", "居酒屋", "隠れ家"],
    intro:
    "落ち着いた雰囲気の店内で、本格的なイタリア料理を楽しめるお店です。今回は特におすすめしたいメニューを紹介します。",

  // おすすめメニュー
  sections: [
    {
      heading: "一品料理",
      paragraphs: [
        "こちらのお店でぜひ食べてほしいのが、自家製パスタです。",
        "もちもちとした食感のパスタに、濃厚なソースがよく絡みます。",
      ],
      image: "/images/Iza2.jpg",
      imageCaption: "厚切り牛タンの炭火焼き",
    },
    {
      heading: "盛り合わせ",
      paragraphs: [
        "雰囲気のある店内で、おいしい焼き魚の盛り合わせを楽しめます。",
      ],
      image: "/images/Iza3.jpg",
      imageCaption: "炭火焼き魚と帆立の盛り合わせ",
  },
],
  // 店舗外観
  exteriorImage: "/images/Iza.jpg",
  exteriorCaption: "お店の入口。おしゃれな雰囲気が印象的です。",
  },

  {
    id: 6,
    genreId: 5,//Cafe
    name: "タソガレコーヒー",
    description: "店舗の紹介文。",
    image: "/images/cafe5.jpg",
    label: "大阪",
  },
    {
    id: 9,
    genreId: 5,//Cafe
    name: "コナズカフェ",
    description: "店舗の紹介文。",
    image: "/images/cafe1.jpg",
    label: "大阪",
  },

  {
    id: 7,
    genreId: 6,//麺類
    name: "香辛薬麺",
    description: "辛さ1、しびれ1でも十分で、病みつきになる",
    image: "/images/Tantan.JPG",
    label: "兵庫, 尼崎",
  },
    {
    id: 8,
    genreId: 6,//麺類
    name: "本格手打ちうどん ゆうすけ",
    description: "もちもちした平麺のうどんとカレーがとてつもなく合う",
    image: "/images/Udon.JPG",
    label: "Osaka",
  },
      {
    id: 10,
    genreId: 7,//スペイン
    name: "Aupa",
    description: "",
    image: "/images/spanish1.JPG",
    label: "大阪",
  },
];