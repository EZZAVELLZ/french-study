import { grammarForWeek, itemsForWeek } from "./catalog";
import { conjugationFor, type VerbConjugation } from "./conjugations";
import { phrasesForWeek } from "./phrases";
import { pronounce } from "./pronounce";
import type { VocabItem } from "./types";
import type { WeekTranslations } from "./week-translations";

export type NobleRow = {
  id: string;
  fr: string;
  pronunciation: string;
  en: string;
  note?: string;
  direct?: string;
  natural?: string;
};

export type NobleWord = {
  id: string;
  french: string;
  pronunciation: string;
  english: string;
  recycledFrom?: number;
};

export type NobleLesson = {
  week: number;
  summary: string;
  recycledFrom: number[];
  teaching: NobleRow[];
  practice: NobleRow[];
  words: NobleWord[];
};

const PARTICIPLES: [string, string][] = [
  ["allé", "allée"], ["arrivé", "arrivée"], ["parti", "partie"], ["sorti", "sortie"],
  ["venu", "venue"], ["resté", "restée"], ["rentré", "rentrée"], ["né", "née"],
  ["tombé", "tombée"], ["devenu", "devenue"], ["revenu", "revenue"], ["descendu", "descendue"],
  ["monté", "montée"], ["entré", "entrée"], ["retourné", "retournée"], ["passé", "passée"],
];

const PERSON_ADJECTIVES = new Set([
  "content", "fatigué", "prêt", "occupé", "libre", "jeune", "malade", "heureux", "triste",
  "désolé", "sûr", "calme", "gentil", "timide", "fier", "inquiet", "surpris", "déçu",
  "pressé", "poli", "prudent", "patient", "régulier", "attentif",
]);

const PLACE_TOPICS = new Set(["home", "travel", "places", "work"]);

type Tense = "present" | "passe" | "futur" | "imparfait" | "subjonctif";

const IRREGULAR_PAST: Record<string, string> = {
  be: "was", have: "had", go: "went", do: "did", make: "made", take: "took",
  come: "came", speak: "spoke", write: "wrote", read: "read", buy: "bought",
  leave: "left", find: "found", give: "gave", say: "said", tell: "told",
};

function informal(french: string): boolean {
  return /(?:^|[^\p{L}])(tu|ton|ta|tes|toi)(?:$|[^\p{L}])/iu.test(french);
}

function englishGloss(item: VocabItem): string {
  return item.english.split(",")[0].split("(")[0].trim();
}

function capitalize(text: string): string {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function jePrefix(form: string): string {
  return /^[aeiouyàâäéèêëïîôùûüh]/i.test(form) ? `j'${form}` : `je ${form}`;
}

function adjectiveForms(item: VocabItem): { m: string; f: string; label: string } {
  const parts = item.french.split(" / ").map((part) => part.trim());
  if (parts.length === 2) return { m: parts[0], f: parts[1], label: `${parts[0]} / ${parts[1]}` };
  return { m: parts[0], f: parts[0], label: parts[0] };
}

function nounEnglish(item: VocabItem): string {
  const gloss = englishGloss(item);
  return /^the\s+/i.test(gloss) ? gloss : `the ${gloss}`;
}

function genderedPairs(week: number): [string, string][] {
  const pairs: [string, string][] = [
    ...PARTICIPLES,
    ["prêt", "prête"],
    ["désolé", "désolée"],
    ["fatigué", "fatiguée"],
    ["content", "contente"],
    ["pressé", "pressée"],
  ];
  for (let current = 1; current <= week; current += 1) {
    for (const item of itemsForWeek(current)) {
      const parts = item.french.split(" / ").map((part) => part.trim());
      if (parts.length === 2 && parts[0] !== parts[1] && !parts[0].includes(" ")) pairs.push([parts[0], parts[1]]);
    }
  }
  return pairs;
}

function withGender(french: string, pairs: [string, string][]): string {
  let result = french;
  for (const [masculine, feminine] of pairs) {
    const pattern = new RegExp(
      `((?:je suis|tu es|je ne suis pas|tu n'es pas|je serai|tu seras|je serais|tu serais)\\s+)${masculine}(?!\\p{L}|\\s*/)`,
      "iu",
    );
    if (pattern.test(result)) result = result.replace(pattern, `$1${masculine} / ${feminine}`);
  }
  return result;
}

function tenseFor(title: string | undefined): Tense {
  const value = (title ?? "").toLowerCase();
  if (value.includes("passé") || value.includes("passe") || value.includes("participle") || value.includes("plus-que")) {
    return "passe";
  }
  if (value.includes("futur") || value.includes("conditionnel")) return "futur";
  if (value.includes("imparfait") || value.includes("depuis")) return "imparfait";
  if (value.includes("subjonctif")) return "subjonctif";
  return "present";
}

function stemOf(verb: VocabItem): string {
  const gloss = englishGloss(verb);
  if (/^to\s+/i.test(gloss)) return gloss.replace(/^to\s+/i, "");
  if (/^can\b/i.test(gloss)) return "can";
  if (/^must\b/i.test(gloss)) return "have to";
  return gloss;
}

function englishPast(stem: string): string {
  if (IRREGULAR_PAST[stem]) return IRREGULAR_PAST[stem];
  if (stem.endsWith("e")) return `${stem}d`;
  if (/[^aeiou]y$/.test(stem)) return `${stem.slice(0, -1)}ied`;
  return `${stem}ed`;
}

function personForm(verb: VerbConjugation, tense: Tense, person: 0 | 1): string {
  if (tense === "imparfait") return verb.imperfect[person];
  if (tense === "futur") return verb.future?.[person] ?? verb.present[person];
  if (tense === "subjonctif") return verb.subjunctive?.[person] ?? verb.present[person];
  return verb.present[person];
}

function passeForm(verb: VerbConjugation, person: "je" | "tu"): string {
  if (verb.auxiliary === "être") {
    const masculine = verb.agreement?.m ?? verb.participle;
    const feminine = verb.agreement?.f ?? verb.participle;
    const participle = masculine === feminine ? masculine : `${masculine} / ${feminine}`;
    return person === "je" ? `je suis ${participle}` : `tu es ${participle}`;
  }
  return person === "je" ? `${jePrefix("ai")} ${verb.participle}` : `tu as ${verb.participle}`;
}

function verbEnglish(verb: VocabItem, person: "I" | "You", tense: Tense): string {
  if (verb.french === "être") {
    if (tense === "imparfait") return person === "I" ? "I used to be" : "You used to be";
    if (tense === "passe") return person === "I" ? "I was" : "You were";
    if (tense === "futur") return person === "I" ? "I will be" : "You will be";
    return person === "I" ? "I am" : "You are";
  }
  if (verb.french === "avoir") {
    if (tense === "imparfait") return person === "I" ? "I used to have" : "You used to have";
    if (tense === "passe") return person === "I" ? "I had" : "You had";
    if (tense === "futur") return person === "I" ? "I will have" : "You will have";
    return person === "I" ? "I have" : "You have";
  }
  if (verb.french === "aller") {
    if (tense === "imparfait") return person === "I" ? "I used to go" : "You used to go";
    if (tense === "passe") return person === "I" ? "I went" : "You went";
    if (tense === "futur") return person === "I" ? "I will go" : "You will go";
    return person === "I" ? "I am going" : "You are going";
  }
  const stem = stemOf(verb);
  if (stem === "can") return person === "I" ? "I can" : "You can";
  if (stem === "have to") return person === "I" ? "I have to" : "You have to";
  if (tense === "passe") return `${person} ${englishPast(stem)}`;
  if (tense === "imparfait") return `${person} used to ${stem}`;
  if (tense === "futur") return person === "I" ? `I will ${stem}` : `You will ${stem}`;
  if (tense === "subjonctif") return person === "I" ? `that I ${stem}` : `that you ${stem}`;
  return `${person} ${stem}`;
}

function verbFrench(verbItem: VocabItem, person: "je" | "tu", tense: Tense): string | null {
  const verb = conjugationFor(verbItem.french);
  if (!verb) return null;
  if (tense === "passe") return passeForm(verb, person);
  if (tense === "futur" && !verb.future) {
    const aller = person === "je" ? "je vais" : "tu vas";
    return `${aller} ${verb.infinitive}`;
  }
  const form = personForm(verb, tense, person === "je" ? 0 : 1);
  return person === "je" ? jePrefix(form) : `tu ${form}`;
}

function englishWithAdverb(verb: VocabItem, person: "I" | "You", tense: Tense, adverb: VocabItem): string {
  const base = verbEnglish(verb, person, tense);
  const word = englishGloss(adverb);
  if (base.startsWith("I am going") || base.startsWith("You are going")) return base.replace("going", `${word} going`);
  if (base.startsWith("I will ") || base.startsWith("You will ")) return base.replace(" will ", ` will ${word} `);
  if (base.startsWith("I ") || base.startsWith("You ")) return `${person} ${word} ${base.replace(/^(I|You) /, "")}`;
  return `${base} ${word}`;
}

function atPlace(noun: VocabItem): string | null {
  const french = noun.french.trim();
  if (french.includes(" / ") || /^les\s/i.test(french)) return null;
  if (!noun.topic || !PLACE_TOPICS.has(noun.topic)) return null;
  if (/^le\s/i.test(french)) return `au ${french.replace(/^le\s+/i, "")}`;
  if (/^la\s/i.test(french)) return `à la ${french.replace(/^la\s+/i, "")}`;
  if (/^l['’]/i.test(french)) return `à l'${french.replace(/^l['’]/i, "")}`;
  return null;
}

function feminineNoun(noun: VocabItem): boolean {
  const french = noun.french.trim();
  if (/^la\s/i.test(french) || /^une\s/i.test(french)) return true;
  if (/^le\s/i.test(french) || /^un\s/i.test(french)) return false;
  return /e$/.test(french.replace(/^l['’]/i, ""));
}

function sampleWeek(week: number, count: number): VocabItem[] {
  const items = itemsForWeek(week);
  const picks = [
    items.find((item) => item.category === "verb"),
    items.filter((item) => item.category === "verb")[1],
    items.find((item) => item.category === "adverb"),
    items.find((item) => item.category === "expression"),
    items.find((item) => item.category === "noun"),
    items.find((item) => item.category === "adjective"),
  ].filter((item): item is VocabItem => Boolean(item));
  return picks.slice(0, count);
}

function recycledWords(week: number): VocabItem[] {
  if (week <= 1) return [];
  const picked: VocabItem[] = [];
  const seen = new Set<string>();
  const add = (items: VocabItem[]) => {
    for (const item of items) {
      if (seen.has(item.id)) continue;
      picked.push(item);
      seen.add(item.id);
    }
  };

  add(sampleWeek(week - 1, Math.min(6, 3 + Math.floor(week / 5))));
  const olderLimit = Math.min(4 + Math.floor(week / 2), 18);
  for (let earlier = week - 2; earlier >= 1 && picked.length < 6 + olderLimit; earlier -= 1) {
    add(sampleWeek(earlier, earlier === 1 || week - earlier > 8 ? 2 : 3));
  }
  if (week >= 5) add(sampleWeek(1, 2));
  return picked;
}

class Builder {
  rows: NobleRow[] = [];
  private seen = new Set<string>();

  constructor(
    private prefix: string,
    private translations: WeekTranslations,
    private pairs: [string, string][],
  ) {}

  add(fr: string, en: string, extra?: Partial<NobleRow>) {
    const french = withGender(fr.trim(), this.pairs);
    const key = french.toLocaleLowerCase("fr");
    if (!en.trim() || !french || this.seen.has(key)) return;
    this.seen.add(key);
    const translation = this.translations[french] ?? this.translations[fr.trim()];
    this.rows.push({
      id: `${this.prefix}-${this.rows.length + 1}`,
      fr: extra?.fr ?? french,
      pronunciation: extra?.pronunciation ?? pronounce(french),
      en,
      note: extra?.note ?? (informal(french) ? "informal" : undefined),
      direct: extra?.direct ?? translation?.[0] ?? en,
      natural: extra?.natural ?? translation?.[1] ?? en,
    });
  }
}

function addVerbChain(
  builder: Builder,
  verb: VocabItem,
  tense: Tense,
  noun: VocabItem | undefined,
  adverb: VocabItem | undefined,
  adjective: VocabItem | undefined,
) {
  builder.add(verb.french, englishGloss(verb));
  const je = verbFrench(verb, "je", tense);
  const tu = verbFrench(verb, "tu", tense);
  if (je) builder.add(`${capitalize(je)}.`, `${verbEnglish(verb, "I", tense)}.`);
  if (tu) builder.add(`${capitalize(tu)}.`, `${verbEnglish(verb, "You", tense)}.`, { note: "informal" });

  if (adverb && je && verb.french !== "être") {
    builder.add(adverb.french, englishGloss(adverb));
    builder.add(`${capitalize(je)} ${adverb.french}.`, `${englishWithAdverb(verb, "I", tense, adverb)}.`);
    if (tu) {
      builder.add(`${capitalize(tu)} ${adverb.french}.`, `${englishWithAdverb(verb, "You", tense, adverb)}.`, {
        note: "informal",
      });
    }
  }

  if (verb.french === "aller" && noun && je) {
    const place = atPlace(noun);
    if (place) {
      builder.add(place, `to ${nounEnglish(noun)}`);
      builder.add(`${capitalize(je)} ${place}.`, `${verbEnglish(verb, "I", tense)} to ${nounEnglish(noun)}.`);
      if (tu) {
        builder.add(`${capitalize(tu)} ${place}.`, `${verbEnglish(verb, "You", tense)} to ${nounEnglish(noun)}.`, {
          note: "informal",
        });
      }
      if (adverb) {
        builder.add(
          `${capitalize(je)} ${adverb.french} ${place}.`,
          `${englishWithAdverb(verb, "I", tense, adverb)} to ${nounEnglish(noun)}.`,
        );
      }
    }
  }

  if (verb.french === "avoir" && noun && je) {
    builder.add(`${capitalize(je)} ${noun.french}.`, `${verbEnglish(verb, "I", tense)} ${nounEnglish(noun)}.`);
    if (tu) {
      builder.add(`${capitalize(tu)} ${noun.french}.`, `${verbEnglish(verb, "You", tense)} ${nounEnglish(noun)}.`, {
        note: "informal",
      });
    }
  }

  if (verb.french === "être" && adjective) {
    const forms = adjectiveForms(adjective);
    builder.add(`Je suis ${forms.label}.`, `I am ${englishGloss(adjective)}.`, {
      note: forms.m !== forms.f ? "said of a man / said of a woman" : undefined,
    });
    builder.add(`Tu es ${forms.label}.`, `You are ${englishGloss(adjective)}.`, { note: "informal" });
  }

  if (verb.exampleFr) builder.add(verb.exampleFr, verb.exampleEn);
}

function addNounChain(builder: Builder, noun: VocabItem, adjective: VocabItem | undefined) {
  builder.add(noun.french, nounEnglish(noun));
  if (adjective && /grand|petit|nouveau|vieux|beau|bon|meilleur|agréable|confortable|pratique|direct/i.test(adjective.french)) {
    const forms = adjectiveForms(adjective);
    const agreed = feminineNoun(noun) ? forms.f : forms.m;
    builder.add(`${capitalize(noun.french)} est ${agreed}.`, `${capitalize(nounEnglish(noun))} is ${englishGloss(adjective)}.`);
  }
  builder.add(noun.exampleFr, noun.exampleEn);
}

function addPersonAdjective(builder: Builder, adjective: VocabItem) {
  const forms = adjectiveForms(adjective);
  builder.add(forms.label, englishGloss(adjective));
  if (PERSON_ADJECTIVES.has(forms.m)) {
    builder.add(`Je suis ${forms.label}.`, `I am ${englishGloss(adjective)}.`, {
      note: forms.m !== forms.f ? "said of a man / said of a woman" : undefined,
    });
    builder.add(`Tu es ${forms.label}.`, `You are ${englishGloss(adjective)}.`, { note: "informal" });
  }
  builder.add(adjective.exampleFr, adjective.exampleEn);
}

function practiceFrom(rows: NobleRow[]): NobleRow[] {
  const longer = rows.filter((row) => /\s/.test(row.fr) && /[.?!]$/.test(row.fr.trim()));
  const chosen = longer.length >= 10 ? longer : rows.filter((row) => /\s/.test(row.fr));
  return chosen.slice(0, 18);
}

export function nobleLesson(week: number, translations: WeekTranslations): NobleLesson {
  const items = itemsForWeek(week);
  const recycled = recycledWords(week);
  const builder = new Builder(`w${week}-noble`, translations, genderedPairs(week));
  const tense = tenseFor(grammarForWeek(week)[0]?.title);
  const verbs = items.filter((item) => item.category === "verb");
  const nouns = items.filter((item) => item.category === "noun");
  const adjectives = items.filter((item) => item.category === "adjective");
  const adverbs = items.filter((item) => item.category === "adverb");
  const expressions = items.filter((item) => item.category === "expression");
  const connectors = items.filter((item) => item.category === "connector");

  verbs.forEach((verb, index) => addVerbChain(builder, verb, tense, nouns[index], adverbs[index % adverbs.length], adjectives[0]));
  nouns.slice(0, 8).forEach((noun, index) => addNounChain(builder, noun, adjectives[index % Math.max(adjectives.length, 1)]));
  adjectives.forEach((adjective) => addPersonAdjective(builder, adjective));
  for (const item of [...expressions.slice(0, 8), ...adverbs, ...connectors.slice(0, 6)]) {
    builder.add(item.category === "noun" ? item.french : item.french, englishGloss(item));
    builder.add(item.exampleFr, item.exampleEn);
  }

  if (recycled.length) {
    const recycledVerbs = recycled.filter((item) => item.category === "verb");
    const recycledNouns = recycled.filter((item) => item.category === "noun");
    const recycledAdverbs = recycled.filter((item) => item.category === "adverb");
    for (const verb of recycledVerbs.slice(0, 3)) {
      addVerbChain(builder, verb, "present", nouns[0] ?? recycledNouns[0], adverbs[0] ?? recycledAdverbs[0], adjectives[0]);
    }
    for (const item of recycled.filter((entry) => entry.category !== "verb").slice(0, 8)) {
      builder.add(item.french, englishGloss(item));
      builder.add(item.exampleFr, item.exampleEn);
    }
    const aller = [...verbs, ...recycledVerbs].find((item) => item.french === "aller") ?? recycledVerbs[0] ?? verbs[0];
    const placeNoun = [...nouns, ...recycledNouns].find((item) => atPlace(item));
    const bringBack = adverbs[0] ?? recycledAdverbs[0];
    if (aller && placeNoun) {
      const place = atPlace(placeNoun);
      const je = verbFrench(aller, "je", tense) ?? verbFrench(aller, "je", "present");
      if (place && je) {
        builder.add(
          `${capitalize(je)}${bringBack ? ` ${bringBack.french}` : ""} ${place}.`,
          `${bringBack ? englishWithAdverb(aller, "I", tense, bringBack) : verbEnglish(aller, "I", tense)} to ${nounEnglish(placeNoun)}.`,
        );
      }
    }
  }

  for (const chain of phrasesForWeek(week)) {
    chain.items.forEach((item, index) => {
      if (index === 0) builder.add(item.fr.replace(/[.?!]$/, ""), item.en.replace(/[.?!]$/, ""));
      builder.add(item.fr, item.en, { note: item.note });
    });
  }

  for (const topic of grammarForWeek(week)) {
    for (const section of topic.sections.slice(0, 2)) {
      for (const example of section.examples.slice(0, 2)) builder.add(example.fr, example.en);
    }
  }

  const words: NobleWord[] = [
    ...items.map((item) => ({
      id: item.id,
      french: item.category === "adjective" ? adjectiveForms(item).label : item.french,
      pronunciation: item.pronunciation,
      english: item.english,
    })),
    ...recycled.map((item) => ({
      id: item.id,
      french: item.category === "adjective" ? adjectiveForms(item).label : item.french,
      pronunciation: item.pronunciation,
      english: item.english,
      recycledFrom: item.week,
    })),
  ];

  return {
    week,
    summary:
      recycled.length === 0
        ? "Read this week like a Paul Noble book: short phrases first, then the same idea with a small change, then longer sentences. French is on the left with a pronunciation guide. English is on the right."
        : `This page uses this week's words and brings back words from ${[...new Set(recycled.map((item) => item.week))].map((item) => `Week ${item}`).join(", ")}. Short phrases come first, then a small change, then longer sentences.`,
    recycledFrom: [...new Set(recycled.map((item) => item.week))],
    teaching: builder.rows,
    practice: practiceFrom(builder.rows),
    words,
  };
}
