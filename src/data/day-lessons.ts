import { itemsForWeek } from "./catalog";
import { dayPlan, type DayNumber } from "./week-days";
import type { WeekTranslations } from "./week-translations";

export type LessonRow = {
  id: string;
  en: string;
  fr: string;
  note?: string;
  direct?: string;
  natural?: string;
  heading?: boolean;
};

export type LessonSection = {
  title: string;
  rows: LessonRow[];
};

const PARTICIPLES: [string, string][] = [
  ["allé", "allée"], ["arrivé", "arrivée"], ["parti", "partie"], ["sorti", "sortie"],
  ["venu", "venue"], ["resté", "restée"], ["rentré", "rentrée"], ["né", "née"],
  ["tombé", "tombée"], ["devenu", "devenue"], ["revenu", "revenue"], ["descendu", "descendue"],
  ["monté", "montée"], ["entré", "entrée"], ["retourné", "retournée"], ["passé", "passée"],
];

function genderedPairs(week: number): [string, string][] {
  const pairs: [string, string][] = [...PARTICIPLES];
  for (const item of itemsForWeek(week)) {
    const parts = item.french.split(" / ").map((part) => part.trim());
    if (parts.length === 2 && parts[0] !== parts[1] && !parts[0].includes(" ")) {
      pairs.push([parts[0], parts[1]]);
    }
  }
  return pairs;
}

function withGender(french: string, pairs: [string, string][]): string {
  let result = french;
  for (const [masculine, feminine] of pairs) {
    const pattern = new RegExp(
      `((?:je suis|tu es|je serai|tu seras|je serais|tu serais)\\s+)${masculine}(?!\\p{L}|\\s*/)`,
      "iu",
    );
    if (pattern.test(result)) result = result.replace(pattern, `$1${masculine} / ${feminine}`);
  }
  return result;
}

function informal(french: string): boolean {
  return /(?:^|[^\p{L}])(tu|ton|ta|tes|toi)(?:$|[^\p{L}])/iu.test(french);
}

export function learningSections(week: number, day: DayNumber, translations: WeekTranslations): LessonSection[] {
  const plan = dayPlan(week, day);
  const pairs = genderedPairs(week);
  const sections: LessonSection[] = [];

  const wordRows: LessonRow[] = plan.vocabulary.slice(0, 8).map((item) => ({
    id: `${item.id}-word`,
    en: item.english,
    fr: item.french,
    direct: item.english,
    natural: item.english,
  }));
  if (wordRows.length) {
    sections.push({ title: "Words for today", rows: wordRows });
  }

  for (const chain of plan.chains) {
    const rows: LessonRow[] = [];
    for (const item of chain.items) {
      const translation = translations[item.fr];
      rows.push({
        id: item.id,
        en: translation?.[1] ?? item.en,
        fr: withGender(item.fr, pairs),
        note: informal(item.fr) ? "informal" : undefined,
        direct: translation?.[0],
        natural: translation?.[1] ?? item.en,
      });
    }
    sections.push({ title: chain.title, rows });
  }

  for (const slice of plan.grammar) {
    for (const index of slice.sections) {
      const section = slice.topic.sections[index];
      if (!section) continue;
      const rows: LessonRow[] = [];
      for (const form of section.forms ?? []) {
        const translation = translations[form.fr];
        rows.push({
          id: `${slice.topic.id}-${index}-${form.form}`,
          en: form.meaning,
          fr: form.form,
        });
        rows.push({
          id: `${slice.topic.id}-${index}-${form.fr}`,
          en: translation?.[1] ?? form.en,
          fr: withGender(form.fr, pairs),
          note: informal(form.fr) ? "informal" : undefined,
          direct: translation?.[0],
          natural: translation?.[1] ?? form.en,
        });
      }
      for (const example of section.examples) {
        const translation = translations[example.fr];
        rows.push({
          id: `${slice.topic.id}-${index}-${example.fr}`,
          en: translation?.[1] ?? example.en,
          fr: withGender(example.fr, pairs),
          note: informal(example.fr) ? "informal" : undefined,
          direct: translation?.[0],
          natural: translation?.[1] ?? example.en,
        });
      }
      sections.push({ title: `${slice.topic.title}: ${section.heading}`, rows });
    }
  }

  return sections;
}

export function reviewRows(week: number, day: DayNumber, translations: WeekTranslations): LessonRow[] {
  const plan = dayPlan(week, day);
  const pairs = genderedPairs(week);
  return plan.chains.flatMap((chain) =>
    chain.items.map((item) => {
      const translation = translations[item.fr];
      return {
        id: item.id,
        en: translation?.[1] ?? item.en,
        fr: withGender(item.fr, pairs),
        note: informal(item.fr) ? "informal" : undefined,
        direct: translation?.[0],
        natural: translation?.[1] ?? item.en,
      };
    }),
  );
}
