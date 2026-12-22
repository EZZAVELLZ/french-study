export const CATEGORIES = [
  "verb",
  "adverb",
  "connector",
  "expression",
  "adjective",
  "noun",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const NOUN_TOPICS = [
  { id: "home", label: "Home and daily life" },
  { id: "food", label: "Food and drink" },
  { id: "people", label: "People and relationships" },
  { id: "work", label: "Work and business" },
  { id: "travel", label: "Travel and transport" },
  { id: "time", label: "Time and dates" },
  { id: "places", label: "Places and directions" },
  { id: "health", label: "Health and the body" },
  { id: "clothing", label: "Clothing and appearance" },
  { id: "emotions", label: "Emotions and opinions" },
  { id: "technology", label: "Technology" },
  { id: "society", label: "Society and culture" },
  { id: "money", label: "Money and shopping" },
] as const;

export type NounTopic = (typeof NOUN_TOPICS)[number]["id"];

export const CATEGORY_LABELS: Record<Category, string> = {
  verb: "Verbs",
  adverb: "Adverbs",
  connector: "Connectors",
  expression: "Expressions",
  adjective: "Adjectives",
  noun: "Nouns",
};

export const WEEKLY_COUNTS: Record<Category, number> = {
  noun: 35,
  verb: 10,
  adjective: 15,
  adverb: 10,
  connector: 10,
  expression: 20,
};

export const TARGETS = {
  verb: 200,
  noun: 900,
  adjective: 250,
  adverb: 150,
  connector: 100,
  expression: 400,
  total: 2000,
  weeks: 20,
} as const;

export type VocabItem = {
  id: string;
  week: number;
  category: Category;
  french: string;
  english: string;
  pronunciation: string;
  exampleFr: string;
  exampleEn: string;
  construction?: string;
  topic?: NounTopic;
};

export type GrammarQuestion = {
  prompt: string;
  explain?: string;
  options: string[];
  answer: number;
};

export type GrammarForm = {
  form: string;
  meaning: string;
  fr: string;
  en: string;
};

export type GrammarTopic = {
  id: string;
  order: number;
  level: "A1" | "A1/A2" | "A2" | "A2/B1" | "B1";
  title: string;
  week: number;
  summary: string;
  sections: { heading: string; body: string; examples: { fr: string; en: string }[]; forms?: GrammarForm[] }[];
  questions: GrammarQuestion[];
  partQuestions?: GrammarQuestion[];
};

export type ListeningSession = {
  id: string;
  week: number;
  day: number;
  title: string;
  items: { itemId: string; promptFr: string; answerEn: string }[];
};
