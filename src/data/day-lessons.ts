import { itemsForWeek } from "./catalog";
import { conjugationFor, type VerbConjugation } from "./conjugations";
import { dayPlan, type DayNumber } from "./week-days";
import type { VocabItem } from "./types";
import type { WeekTranslations } from "./week-translations";

export type LessonRow = {
  id: string;
  en: string;
  fr: string;
  note?: string;
  direct?: string;
  natural?: string;
  heading?: boolean;
  practice?: boolean;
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

const FEMININE_L = new Set([
  "eau", "année", "école", "entreprise", "église", "armoire", "étagère", "ampoule", "éponge",
  "équipe", "escale", "amitié", "aide", "imprimante", "urne", "opinion", "épargne", "usine",
  "écoute", "odeur", "huile", "heure", "histoire", "idée", "image", "île", "entrée", "erreur",
  "habitude", "herbe", "horloge", "épaule", "oreille", "addition", "addition", "envie",
]);

const MASCULINE_L = new Set([
  "ami", "enfant", "argent", "avion", "arrêt de bus", "euro", "homme", "aéroport", "hôtel",
  "avis", "écran", "horaire", "hôpital", "escalier", "employé", "avenir", "œuf", "inconvénient",
  "ordre", "interrupteur", "évier", "aspirateur", "immeuble", "ascenseur", "oignon", "entretien",
  "ordre du jour", "objectif", "impôt", "office de tourisme", "amour", "hôte", "identifiant",
  "écran tactile", "appel vidéo", "électeur", "avocat", "hymne", "échange", "atelier", "écrou",
  "outil", "incident", "ingénieur", "oubli", "objectif de la semaine", "accent", "ordinateur",
  "âge", "été", "hiver", "automne", "appartement", "ascenseur", "animal", "arbre", "art",
]);

const PLACE_TOPICS = new Set(["home", "travel", "places", "work"]);
const SIZE_NOUNS = /maison|cuisine|chambre|jardin|appartement|ville|hôtel|gare|parc|magasin|bureau|salle|salon|immeuble|plage|rue|école|musée|restaurant|voiture|train|valise|fenêtre|porte/i;

type Gender = "m" | "f" | "p" | "pair" | null;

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
      `((?:je suis|tu es|je ne suis pas|tu n'es pas|je serai|tu seras|je serais|tu serais|je ne serais pas)\\s+)${masculine}(?!\\p{L}|\\s*/)`,
      "iu",
    );
    if (pattern.test(result)) result = result.replace(pattern, `$1${masculine} / ${feminine}`);
  }
  return result;
}

function informal(french: string): boolean {
  return /(?:^|[^\p{L}])(tu|ton|ta|tes|toi)(?:$|[^\p{L}])/iu.test(french);
}

function bareNoun(french: string): string {
  return french
    .replace(/^(le|la|les)\s+/i, "")
    .replace(/^l['’]/i, "")
    .replace(/^(un|une|des)\s+/i, "");
}

function nounGender(item: VocabItem): Gender {
  const french = item.french.trim();
  if (french.includes(" / ")) return "pair";
  if (/^les\s/i.test(french)) return "p";
  if (/^la\s/i.test(french)) return "f";
  if (/^le\s/i.test(french)) return "m";
  if (/^l['’]/i.test(french)) {
    const bare = bareNoun(french).toLowerCase();
    if (FEMININE_L.has(bare)) return "f";
    if (MASCULINE_L.has(bare)) return "m";
    const example = item.exampleFr.toLowerCase();
    if (new RegExp(`\\b(une|la|ma|ta|sa|cette)\\s+${bare}\\b`).test(example)) return "f";
    if (new RegExp(`\\b(un|le|mon|ton|son|ce|cet|du|au)\\s+${bare}\\b`).test(example)) return "m";
    if (/\b(froide|grande|petite|belle|nouvelle|vieille|ouverte|fermée)\b/.test(example)) return "f";
    return null;
  }
  return "m";
}

function adjectiveForms(item: VocabItem): { m: string; f: string; label: string } {
  const parts = item.french.split(" / ").map((part) => part.trim());
  if (parts.length === 2) return { m: parts[0], f: parts[1], label: `${parts[0]} / ${parts[1]}` };
  return { m: parts[0], f: parts[0], label: parts[0] };
}

function agreedAdjective(item: VocabItem, gender: Gender): string | null {
  if (gender === "p" || gender === "pair" || gender === null) return null;
  const forms = adjectiveForms(item);
  return gender === "f" ? forms.f : forms.m;
}

function capitalize(text: string): string {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function englishGloss(item: VocabItem): string {
  return item.english.split(",")[0].split("(")[0].trim();
}

function jePrefix(form: string): string {
  return /^[aeiouyàâäéèêëïîôùûüh]/i.test(form) ? `j'${form}` : `je ${form}`;
}

function atNoun(item: VocabItem): string | null {
  const french = item.french.trim();
  if (french.includes(" / ") || /^les\s/i.test(french)) return null;
  if (/^le\s/i.test(french)) return `au ${bareNoun(french)}`;
  if (/^la\s/i.test(french)) return `à la ${bareNoun(french)}`;
  if (/^l['’]/i.test(french)) return `à l'${bareNoun(french)}`;
  return null;
}

type Tense = "present" | "passe" | "futur" | "imparfait" | "subjonctif";

function tenseFor(title: string | undefined): Tense {
  const value = (title ?? "").toLowerCase();
  if (value.includes("passé") || value.includes("passe")) return "passe";
  if (value.includes("futur")) return "futur";
  if (value.includes("imparfait")) return "imparfait";
  if (value.includes("subjonctif")) return "subjonctif";
  return "present";
}

function personForm(verb: VerbConjugation, tense: Tense, person: 0 | 1): string | null {
  if (tense === "imparfait") return verb.imperfect[person];
  if (tense === "futur") return verb.future?.[person] ?? null;
  if (tense === "subjonctif") return verb.subjunctive?.[person] ?? null;
  if (tense === "passe") return null;
  return verb.present[person];
}

function passeJe(verb: VerbConjugation): string {
  if (verb.auxiliary === "être") {
    const masculine = verb.agreement?.m ?? verb.participle;
    const feminine = verb.agreement?.f ?? verb.participle;
    const participle = masculine === feminine ? masculine : `${masculine} / ${feminine}`;
    return `je suis ${participle}`;
  }
  return `${jePrefix("ai")} ${verb.participle}`;
}

function passeTu(verb: VerbConjugation): string {
  if (verb.auxiliary === "être") {
    const masculine = verb.agreement?.m ?? verb.participle;
    const feminine = verb.agreement?.f ?? verb.participle;
    const participle = masculine === feminine ? masculine : `${masculine} / ${feminine}`;
    return `tu es ${participle}`;
  }
  return `tu as ${verb.participle}`;
}

class Builder {
  rows: LessonRow[] = [];
  private seen = new Set<string>();

  constructor(private prefix: string) {}

  add(en: string, fr: string, extra?: Partial<LessonRow>) {
    const key = fr.trim().toLocaleLowerCase("fr");
    if (!en.trim() || !fr.trim() || this.seen.has(key)) return;
    this.seen.add(key);
    const french = extra?.fr ?? fr;
    this.rows.push({
      id: `${this.prefix}-${this.rows.length + 1}`,
      en,
      fr: french,
      note: extra?.note ?? (informal(french) ? "informal" : undefined),
      direct: extra?.direct ?? en,
      natural: extra?.natural ?? en,
      practice: extra?.practice ?? /\s/.test(french),
    });
  }
}

const SIZE_ADJECTIVES = new Set(["grand", "petit", "nouveau", "vieux", "beau", "joli"]);
const PERSON_ADJECTIVES = new Set([
  "content", "fatigué", "prêt", "occupé", "libre", "jeune", "malade", "heureux", "triste",
  "désolé", "sûr", "calme", "gentil", "timide", "fier", "inquiet", "surpris", "déçu",
]);

const IRREGULAR_PAST: Record<string, string> = {
  be: "was", have: "had", go: "went", do: "did", make: "made", take: "took", drink: "drank",
  eat: "ate", see: "saw", come: "came", speak: "spoke", write: "wrote", read: "read",
  sleep: "slept", buy: "bought", bring: "brought", think: "thought", know: "knew",
  leave: "left", feel: "felt", find: "found", give: "gave", say: "said", tell: "told",
  run: "ran", sit: "sat", stand: "stood", understand: "understood", win: "won", lose: "lost",
  pay: "paid", sell: "sold", send: "sent", meet: "met", hear: "heard", hold: "held",
  choose: "chose", begin: "began", put: "put", let: "let", cost: "cost",
};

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

function shortEnglish(verb: VocabItem, person: "I" | "You", tense: Tense): string {
  if (verb.french === "être") {
    if (tense === "imparfait") return person === "I" ? "I used to be" : "You used to be";
    if (tense === "passe") return person === "I" ? "I was" : "You were";
    if (tense === "futur") return person === "I" ? "I am going to be" : "You are going to be";
    return person === "I" ? "I am" : "You are";
  }
  if (verb.french === "avoir") {
    if (tense === "imparfait") return person === "I" ? "I used to have" : "You used to have";
    if (tense === "passe") return person === "I" ? "I had" : "You had";
    return person === "I" ? "I have" : "You have";
  }
  if (verb.french === "aller") {
    if (tense === "imparfait") return person === "I" ? "I used to go" : "You used to go";
    if (tense === "passe") return person === "I" ? "I went" : "You went";
    if (tense === "futur") return person === "I" ? "I am going to go" : "You are going to go";
    return person === "I" ? "I am going" : "You are going";
  }
  const stem = stemOf(verb);
  if (stem === "can") return person === "I" ? "I can" : "You can";
  if (stem === "have to") return person === "I" ? "I have to" : "You have to";
  if (tense === "passe") return `${person} ${englishPast(stem)}`;
  if (tense === "imparfait") return `${person} used to ${stem}`;
  if (tense === "futur") return person === "I" ? `I am going to ${stem}` : `You are going to ${stem}`;
  if (tense === "subjonctif") return person === "I" ? `that I ${stem}` : `that you ${stem}`;
  return `${person} ${stem}`;
}

function nounEnglish(item: VocabItem): string {
  const gloss = englishGloss(item);
  return /^the\s+/i.test(gloss) ? gloss : `the ${gloss}`;
}

function formEnglish(form: string, meaning: string): string {
  if (form === "le" || form === "la" || form === "les" || form === "l'") return "the";
  if (form === "un" || form === "une") return "a";
  if (form === "des") return "some";
  if (/with a |before a |or an,/i.test(meaning)) return form;
  return meaning;
}

function isPhraseForm(form: string): boolean {
  return /^(le|la|les|l'|un|une|des)$/i.test(form.trim())
    || form.includes("…")
    || form.includes("+")
    || /\b(je|tu|il|elle|nous|vous|on|j')\b/i.test(form)
    || /^(le|la|les|un|une|des|du|de|à|au)\b/i.test(form);
}

function addVerbLesson(builder: Builder, verbItem: VocabItem, tense: Tense, noun: VocabItem | undefined) {
  const verb = conjugationFor(verbItem.french);
  builder.add(englishGloss(verbItem), verbItem.french);
  if (!verb) {
    builder.add(verbItem.exampleEn, verbItem.exampleFr, { practice: true });
    return;
  }

  if (tense === "passe") {
    builder.add(shortEnglish(verbItem, "I", "passe"), passeJe(verb), {
      direct: verb.auxiliary === "être" ? `I am ${verb.participle}` : `I have ${verb.participle}`,
      natural: shortEnglish(verbItem, "I", "passe"),
    });
    builder.add(shortEnglish(verbItem, "You", "passe"), passeTu(verb), { note: "informal" });
    builder.add(`Yesterday ${shortEnglish(verbItem, "I", "passe").replace(/^I /, "I ").toLowerCase().replace(/^i /, "I ")}.`, `Hier, ${passeJe(verb)}.`, {
      practice: true,
    });
  } else if (tense === "futur") {
    builder.add("I am going", "je vais");
    builder.add(shortEnglish(verbItem, "I", "futur"), `je vais ${verb.infinitive}`, {
      direct: `I go ${verb.infinitive}`,
      natural: shortEnglish(verbItem, "I", "futur"),
    });
    builder.add(shortEnglish(verbItem, "You", "futur"), `tu vas ${verb.infinitive}`, { note: "informal" });
  } else {
    const je = personForm(verb, tense === "subjonctif" ? "subjonctif" : tense, 0) ?? verb.present[0];
    const tu = personForm(verb, tense === "subjonctif" ? "subjonctif" : tense, 1) ?? verb.present[1];
    builder.add(shortEnglish(verbItem, "I", tense), jePrefix(je));
    builder.add(shortEnglish(verbItem, "You", tense), `tu ${tu}`, { note: "informal" });
    if (tense === "subjonctif") {
      builder.add(`I have to ${stemOf(verbItem)}`, `il faut que ${jePrefix(je)}`, { practice: true });
    }
  }

  if (noun && verbItem.french === "aller" && noun.topic && PLACE_TOPICS.has(noun.topic) && tense === "present") {
    const place = atNoun(noun);
    if (place) {
      builder.add(`to ${nounEnglish(noun).replace(/^the\s+/i, "the ")}`, place);
      builder.add(`I am going to ${nounEnglish(noun)}.`, `${capitalize(jePrefix(verb.present[0]))} ${place}.`, {
        practice: true,
      });
      builder.add(`You are going to ${nounEnglish(noun)}.`, `Tu ${verb.present[1]} ${place}.`, {
        note: "informal",
        practice: true,
      });
    }
  }

  if (noun && verbItem.french === "avoir" && tense === "present") {
    builder.add(nounEnglish(noun), noun.french);
    builder.add(`I have ${nounEnglish(noun)}.`, `J'ai ${noun.french}.`, { practice: true });
    builder.add(`You have ${nounEnglish(noun)}.`, `Tu as ${noun.french}.`, { note: "informal", practice: true });
  }

  builder.add(verbItem.exampleEn, verbItem.exampleFr, { practice: true });
}

function addChainOpeners(builder: Builder, french: string, english: string) {
  const openers: [RegExp, string, string][] = [
    [/^Je vais /i, "I am going", "Je vais"],
    [/^Je veux /i, "I want", "Je veux"],
    [/^Je prends /i, "I take", "Je prends"],
    [/^Je suis /i, "I am", "Je suis"],
    [/^J'ai /i, "I have", "J'ai"],
    [/^Je peux /i, "I can", "Je peux"],
    [/^Je dois /i, "I have to", "Je dois"],
    [/^J'étais /i, "I was", "J'étais"],
    [/^Je vais /i, "I am going", "Je vais"],
  ];
  for (const [pattern, en, fr] of openers) {
    if (pattern.test(french) && french.trim() !== fr && french.trim() !== `${fr}.`) {
      builder.add(en, fr);
      break;
    }
  }
  void english;
}

export function learningSections(week: number, day: DayNumber, translations: WeekTranslations): LessonSection[] {
  const plan = dayPlan(week, day);
  const pairs = genderedPairs(week);
  for (const item of itemsForWeek(week)) {
    const parts = item.french.split(" / ").map((part) => part.trim());
    if (parts.length === 2 && !parts[0].includes(" ")) pairs.push([parts[0], parts[1]]);
  }
  pairs.push(["prêt", "prête"], ["désolé", "désolée"], ["fatigué", "fatiguée"], ["content", "contente"]);

  const sections: LessonSection[] = [];
  const verbs = plan.vocabulary.filter((item) => item.category === "verb");
  const nouns = plan.vocabulary.filter((item) => item.category === "noun");
  const adjectives = plan.vocabulary.filter((item) => item.category === "adjective");
  const adverbs = plan.vocabulary.filter((item) => item.category === "adverb");
  const expressions = plan.vocabulary.filter((item) => item.category === "expression");
  const connectors = plan.vocabulary.filter((item) => item.category === "connector");
  const tense = tenseFor(plan.grammar[0]?.topic.title);

  for (const slice of plan.grammar) {
    for (const index of slice.sections) {
      const section = slice.topic.sections[index];
      if (!section) continue;
      const builder = new Builder(`${week}-${day}-g-${slice.topic.id}-${index}`);
      for (const form of section.forms ?? []) {
        if (isPhraseForm(form.form)) builder.add(formEnglish(form.form, form.meaning), form.form);
        if (!isPhraseForm(form.form) || form.fr !== form.form) {
          const translation = translations[form.fr];
          builder.add(translation?.[1] ?? form.en, withGender(form.fr, pairs), {
            direct: translation?.[0] ?? form.en,
            natural: translation?.[1] ?? form.en,
            practice: true,
          });
        }
      }
      for (const example of section.examples) {
        const translation = translations[example.fr];
        builder.add(translation?.[1] ?? example.en, withGender(example.fr, pairs), {
          direct: translation?.[0] ?? example.en,
          natural: translation?.[1] ?? example.en,
          practice: true,
        });
      }
      if (builder.rows.length) {
        sections.push({ title: `${slice.topic.title}: ${section.heading}`, rows: builder.rows });
      }
    }
  }

  const wordBuilder = new Builder(`${week}-${day}-words`);
  verbs.forEach((verb, index) => addVerbLesson(wordBuilder, verb, tense, nouns[index]));
  nouns.forEach((noun) => {
    wordBuilder.add(nounEnglish(noun), noun.french);
    const size = adjectives.find((adjective) => SIZE_ADJECTIVES.has(adjectiveForms(adjective).m));
    const agreed = size && SIZE_NOUNS.test(noun.french) ? agreedAdjective(size, nounGender(noun)) : null;
    if (size && agreed && nounGender(noun) !== "p") {
      wordBuilder.add(englishGloss(size), adjectiveForms(size).label);
      wordBuilder.add(`${capitalize(nounEnglish(noun))} is ${englishGloss(size)}.`, `${capitalize(noun.french)} est ${agreed}.`, {
        practice: true,
      });
    }
    wordBuilder.add(noun.exampleEn, noun.exampleFr, { practice: true });
  });
  adjectives.forEach((adjective) => {
    const forms = adjectiveForms(adjective);
    wordBuilder.add(englishGloss(adjective), forms.label);
    if (PERSON_ADJECTIVES.has(forms.m)) {
      wordBuilder.add(`I am ${englishGloss(adjective)}.`, `Je suis ${forms.label}.`, { practice: true });
      wordBuilder.add(`You are ${englishGloss(adjective)}.`, `Tu es ${forms.label}.`, { note: "informal", practice: true });
    }
    wordBuilder.add(adjective.exampleEn, adjective.exampleFr, { practice: true });
  });
  for (const item of [...expressions, ...adverbs, ...connectors]) {
    wordBuilder.add(englishGloss(item), item.french);
    wordBuilder.add(item.exampleEn, item.exampleFr, { practice: true });
  }
  if (wordBuilder.rows.length) {
    sections.push({ title: "Today's words, built into sentences", rows: wordBuilder.rows });
  }

  for (const chain of plan.chains) {
    const builder = new Builder(`${week}-${day}-${chain.id}`);
    chain.items.forEach((item, index) => {
      if (index === 0) addChainOpeners(builder, item.fr, item.en);
      const translation = translations[item.fr];
      builder.add(translation?.[1] ?? item.en, withGender(item.fr, pairs), {
        note: item.note ?? (informal(item.fr) ? "informal" : undefined),
        direct: translation?.[0],
        natural: translation?.[1] ?? item.en,
        practice: true,
      });
    });
    if (builder.rows.length) sections.push({ title: chain.title, rows: builder.rows });
  }

  return sections.map((section) => ({
    ...section,
    rows: section.rows.map((row) => ({ ...row, fr: withGender(row.fr, pairs) })),
  }));
}

export function reviewRows(week: number, day: DayNumber, translations: WeekTranslations): LessonRow[] {
  const plan = dayPlan(week, day);
  const rows: LessonRow[] = [];
  const seen = new Set<string>();
  for (const covered of plan.covers) {
    for (const section of learningSections(week, covered, translations)) {
      for (const row of section.rows) {
        if (!row.practice) continue;
        if (seen.has(row.fr)) continue;
        seen.add(row.fr);
        rows.push(row);
      }
    }
  }
  return rows;
}

