import { itemsForWeek, weekPlan } from "./catalog";
import { phrasesForWeek } from "./phrases";
import type { GrammarTopic, VocabItem } from "./types";
import type { PhraseChain } from "./phrases";

export const DAYS = [1, 2, 3, 4, 5, 6, 7] as const;
export type DayNumber = (typeof DAYS)[number];

export const LEARNING_DAYS = [1, 2, 3, 5, 6] as const;

export type GrammarSlice = {
  topic: GrammarTopic;
  sections: number[];
  practice: boolean;
  parts: boolean;
};

export type DayPlan = {
  week: number;
  day: DayNumber;
  kind: "learning" | "review";
  title: string;
  summary: string;
  covers: DayNumber[];
  vocabulary: VocabItem[];
  chains: PhraseChain[];
  grammar: GrammarSlice[];
};

const DAY_TITLES: Record<DayNumber, string> = {
  1: "Day 1 · Learning",
  2: "Day 2 · Learning",
  3: "Day 3 · Learning",
  4: "Day 4 · Review of Days 1–3",
  5: "Day 5 · Learning",
  6: "Day 6 · Learning",
  7: "Day 7 · Review of Days 5–6",
};

export function isDayNumber(value: number): value is DayNumber {
  return DAYS.includes(value as DayNumber);
}

export function dayTitle(day: DayNumber): string {
  return DAY_TITLES[day];
}

const DAY_QUOTAS: Record<VocabItem["category"], number> = {
  verb: 2,
  adverb: 2,
  connector: 2,
  expression: 4,
  adjective: 3,
  noun: 7,
};

function mixedVocabulary(week: number): VocabItem[][] {
  const items = itemsForWeek(week);
  const days: VocabItem[][] = LEARNING_DAYS.map(() => []);
  for (const category of Object.keys(DAY_QUOTAS) as VocabItem["category"][]) {
    const group = items.filter((item) => item.category === category);
    const size = DAY_QUOTAS[category];
    days.forEach((day, index) => {
      day.push(...group.slice(index * size, index * size + size));
    });
  }
  return days;
}

function learningIndex(day: DayNumber): number {
  return LEARNING_DAYS.indexOf(day as (typeof LEARNING_DAYS)[number]);
}

function sentencesByLearningDay(week: number): PhraseChain[][] {
  const days: PhraseChain[][] = LEARNING_DAYS.map(() => []);
  phrasesForWeek(week).forEach((chain, index) => {
    days[index % LEARNING_DAYS.length].push(chain);
  });
  return days;
}

function grammarByLearningDay(week: number): GrammarSlice[][] {
  const topics = weekPlan(week).grammar;
  const days: GrammarSlice[][] = LEARNING_DAYS.map(() => []);
  const first = topics[0];
  const second = topics[1];

  function add(dayIndex: number, topic: GrammarTopic | undefined, sections: number[], practice: boolean, parts: boolean) {
    if (!topic) return;
    days[dayIndex].push({ topic, sections, practice, parts });
  }

  if (first) {
    if (first.sections.length >= 3) {
      add(0, first, [0], false, false);
      add(1, first, [1], false, false);
      add(2, first, first.sections.map((_, i) => i).filter((i) => i >= 2), true, true);
    } else if (first.sections.length === 2) {
      add(0, first, [0], false, false);
      add(1, first, [1], false, false);
      add(2, first, [], true, true);
    } else {
      add(0, first, [0], false, false);
      add(1, first, [], true, false);
      add(2, first, [], false, true);
    }
  }

  if (second) {
    const last = second.sections.length - 1;
    add(3, second, second.sections.map((_, i) => i).filter((i) => i < last || second.sections.length === 1), false, false);
    if (second.sections.length > 1) add(4, second, [last], true, true);
    else add(4, second, [], true, true);
  }

  return days;
}

function mergeChains(groups: PhraseChain[][]): PhraseChain[] {
  const chains: PhraseChain[] = [];
  for (const group of groups) {
    for (const chain of group) {
      const existing = chains.find((item) => item.id === chain.id);
      if (existing) existing.items.push(...chain.items);
      else chains.push({ ...chain, items: [...chain.items] });
    }
  }
  return chains;
}

function mergeGrammar(groups: GrammarSlice[][]): GrammarSlice[] {
  const slices: GrammarSlice[] = [];
  for (const group of groups) {
    for (const slice of group) {
      const existing = slices.find((item) => item.topic.id === slice.topic.id);
      if (!existing) {
        slices.push({ ...slice, sections: [...slice.sections] });
        continue;
      }
      for (const section of slice.sections) {
        if (!existing.sections.includes(section)) existing.sections.push(section);
      }
      existing.practice = existing.practice || slice.practice;
      existing.parts = existing.parts || slice.parts;
    }
  }
  return slices;
}

export function dayPlan(week: number, day: DayNumber): DayPlan {
  const vocabulary = mixedVocabulary(week);
  const sentences = sentencesByLearningDay(week);
  const grammar = grammarByLearningDay(week);

  if (day === 4 || day === 7) {
    const covers = day === 4 ? ([1, 2, 3] as DayNumber[]) : ([5, 6] as DayNumber[]);
    const indexes = covers.map((item) => learningIndex(item));
    return {
      week,
      day,
      kind: "review",
      title: DAY_TITLES[day],
      summary:
        day === 4
          ? "Practise the words, sentences and grammar from Days 1–3. Nothing new is introduced today."
          : "Practise the words, sentences and grammar from Days 5–6. Nothing new is introduced today.",
      covers,
      vocabulary: indexes.flatMap((index) => vocabulary[index]),
      chains: mergeChains(indexes.map((index) => sentences[index])),
      grammar: mergeGrammar(indexes.map((index) => grammar[index])),
    };
  }

  const index = learningIndex(day);
  return {
    week,
    day,
    kind: "learning",
    title: DAY_TITLES[day],
    summary: "Learn the new words, sentences and grammar for this day. Each section starts closed.",
    covers: [day],
    vocabulary: vocabulary[index] ?? [],
    chains: sentences[index] ?? [],
    grammar: grammar[index] ?? [],
  };
}

export function weekDayPlans(week: number): DayPlan[] {
  return DAYS.map((day) => dayPlan(week, day));
}
