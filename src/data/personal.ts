// Placeholder personal content — swap these out for your real stats, stories, and photos.

export const currently = [
  "patching this site in production.",
  "shipping pipelines on Airflow.",
  "chasing a sub-20 5K.",
  "planning the next trip.",
];

export const heroStats = [
  { value: "5+", label: "years shipping" },
  { value: "21:14", label: "fastest 5K" },
  { value: "13", label: "cities visited" },
  { value: "∞", label: "curiosity" },
];

export const hobbies = [
  {
    title: "Running",
    icon: "running",
    blurb:
      "Chasing a sub-20 5K and slowly working up to a first marathon. Early morning river loops are the reset button before a day of pipelines.",
    stat: { label: "5K PB", value: "21:14" },
  },
  {
    title: "Gym & strength training",
    icon: "dumbbell",
    blurb:
      "Four sessions a week, mostly compound lifts. Treat progressive overload the same way I treat production systems — track it, review it, iterate.",
    stat: { label: "Training since", value: "2019" },
  },
  {
    title: "Travel",
    icon: "compass",
    blurb:
      "Aiming for a new country every year. Equal parts hiking trails, hawker markets, and finding the local specialty coffee spot.",
    stat: { label: "Countries visited", value: "5" },
  },
  {
    title: "Cooking",
    icon: "flame",
    blurb:
      "Vietnamese home cooking on weeknights, ambitious slow-cook projects on weekends. Currently obsessed with getting phở broth right.",
    stat: { label: "Go-to dish", value: "Phở bò" },
  },
];

export type CountryStops = {
  country: string;
  flag: string;
  stops: { place: string; note?: string }[];
};

export const beenThere: CountryStops[] = [
  {
    country: "Australia",
    flag: "🇦🇺",
    stops: [
      { place: "Melbourne", note: "Home, as of this winter." },
      { place: "Sydney" },
    ],
  },
  {
    country: "New Zealand",
    flag: "🇳🇿",
    stops: [
      { place: "Auckland", note: "Where I grew this whole thing." },
      { place: "Christchurch" },
      { place: "Queenstown", note: "Went for one hike, stayed for four." },
    ],
  },
  {
    country: "Vietnam",
    flag: "🇻🇳",
    stops: [
      { place: "Hà Nội", note: "Phở for breakfast, again someday." },
      { place: "Sài Gòn" },
      { place: "Nha Trang" },
      { place: "Đà Nẵng" },
    ],
  },
  {
    country: "Japan",
    flag: "🇯🇵",
    stops: [
      { place: "Tokyo" },
      { place: "Sapporo", note: "Snow up to the shop signs." },
    ],
  },
  {
    country: "Thailand",
    flag: "🇹🇭",
    stops: [
      { place: "Bangkok", note: "Street food crawl disguised as a holiday." },
      { place: "Chiang Mai" },
    ],
  },
];

export const somedayList = [
  { place: "Tokyo", flag: "🇯🇵" },
  { place: "Seoul", flag: "🇰🇷" },
  { place: "Switzerland", flag: "🇨🇭" },
  { place: "Iceland", flag: "🇮🇸" },
  { place: "Peru", flag: "🇵🇪" },
  { place: "Portugal", flag: "🇵🇹" },
  { place: "Nepal", flag: "🇳🇵" },
  { place: "Morocco", flag: "🇲🇦" },
];

export const travelStats = [
  { value: "13", label: "cities visited" },
  { value: "5", label: "countries" },
  { value: "8", label: "on the list" },
];

export type PhotoPlaceholder = {
  id: string;
  caption: string;
  tone: "clay" | "sage" | "gold" | "ink";
  wide?: boolean;
};

export type PhotoMonth = {
  month: string;
  frames: PhotoPlaceholder[];
};

export const photoMonths: PhotoMonth[] = [
  {
    month: "June 2026",
    frames: [
      { id: "p-1", caption: "First winter run along the Yarra", tone: "sage", wide: true },
      { id: "p-2", caption: "New city, same barbell", tone: "ink" },
    ],
  },
  {
    month: "March 2026",
    frames: [
      { id: "p-3", caption: "Farewell dinner with the Auckland crew", tone: "clay" },
      { id: "p-4", caption: "Dad's birthday — phở turned out right", tone: "gold" },
    ],
  },
  {
    month: "November 2025",
    frames: [
      { id: "p-5", caption: "Ha Long Bay from the top deck", tone: "sage", wide: true },
      { id: "p-6", caption: "Hà Nội old quarter, 6am", tone: "clay" },
    ],
  },
  {
    month: "August 2025",
    frames: [
      { id: "p-7", caption: "21:14 — parkrun PB, barely alive", tone: "gold" },
      { id: "p-8", caption: "Kamo River sunrise, Kyoto", tone: "ink" },
    ],
  },
];
