import { conjugationFor, withSubject, type VerbConjugation } from "./conjugations";

export const PRACTICE_TENSES = [
  { id: "present", label: "Present" },
  { id: "passe-compose", label: "Passé composé" },
  { id: "imparfait", label: "Imparfait" },
  { id: "future", label: "Future" },
] as const;

export type PracticeTense = (typeof PRACTICE_TENSES)[number]["id"];
export type QuestionStyle = "type" | "ending" | "choice";

export const PRACTICE_VERBS = [
  "parler",
  "finir",
  "vendre",
  "manger",
  "travailler",
  "chercher",
  "trouver",
  "demander",
  "choisir",
  "réussir",
  "remplir",
  "grandir",
  "attendre",
  "répondre",
  "perdre",
  "entendre",
  "être",
  "avoir",
  "aller",
  "faire",
  "pouvoir",
  "vouloir",
  "devoir",
  "savoir",
  "voir",
  "venir",
  "prendre",
  "mettre",
  "dire",
  "lire",
  "écrire",
  "boire",
  "croire",
  "connaître",
  "recevoir",
  "partir",
  "apprendre",
  "comprendre",
  "permettre",
  "promettre",
  "revenir",
  "devenir",
  "tenir",
  "retenir",
  "maintenir",
  "refaire",
  "défaire",
  "décrire",
  "inscrire",
  "repartir",
] as const;

const SIX_SUBJECTS = [
  { label: "je", index: 0 },
  { label: "tu", index: 1 },
  { label: "il/elle/on", index: 2 },
  { label: "nous", index: 3 },
  { label: "vous", index: 4 },
  { label: "ils/elles", index: 5 },
] as const;

type AgreementKind = "m" | "f" | "mp" | "fp" | "je-tu" | "nous" | "vous";

const PASSE_SUBJECTS: { label: string; index: number; agreement: AgreementKind }[] = [
  { label: "je", index: 0, agreement: "je-tu" },
  { label: "tu", index: 1, agreement: "je-tu" },
  { label: "il", index: 2, agreement: "m" },
  { label: "elle", index: 2, agreement: "f" },
  { label: "on", index: 2, agreement: "m" },
  { label: "nous", index: 3, agreement: "nous" },
  { label: "vous", index: 4, agreement: "vous" },
  { label: "ils", index: 5, agreement: "mp" },
  { label: "elles", index: 5, agreement: "fp" },
];

const AVOIR = ["ai", "as", "a", "avons", "avez", "ont"] as const;
const ETRE = ["suis", "es", "est", "sommes", "êtes", "sont"] as const;

const IMPERFECT_ENDINGS = ["ais", "ais", "ait", "ions", "iez", "aient"] as const;
const FUTURE_ENDINGS = ["ai", "as", "a", "ons", "ez", "ont"] as const;

export type VerbCard = {
  id: string;
  tense: PracticeTense;
  style: QuestionStyle;
  infinitive: string;
  subject: string;
  prompt: string;
  preferred: string;
  accepted: string[];
  note?: string;
  stem?: string;
  ending?: string;
  endingOptions?: string[];
  aux?: string;
  auxOptions?: string[];
  participle?: string;
  acceptedParticiples?: string[];
  participleOptions?: string[];
  choices?: string[];
};

function verbOrThrow(infinitive: string): VerbConjugation {
  const verb = conjugationFor(infinitive);
  if (!verb) throw new Error(`Missing conjugation for ${infinitive}`);
  if (!verb.future) throw new Error(`Missing future for ${infinitive}`);
  return verb;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function unique(items: string[]): string[] {
  return [...new Set(items.filter(Boolean))];
}

function phrase(subject: string, form: string): string {
  if (subject === "il/elle/on") return `il ${form}`;
  if (subject === "ils/elles") return `ils ${form}`;
  return withSubject(subject, form);
}

function simpleAccepted(subject: string, form: string): string[] {
  if (subject === "il/elle/on") return [`il ${form}`, `elle ${form}`, `on ${form}`, `il/elle/on ${form}`];
  if (subject === "ils/elles") return [`ils ${form}`, `elles ${form}`, `ils/elles ${form}`];
  return [phrase(subject, form)];
}

function simpleForm(verb: VerbConjugation, tense: PracticeTense, index: number): string {
  if (tense === "present") return verb.present[index];
  if (tense === "imparfait") return verb.imperfect[index];
  if (tense === "future") return verb.future![index];
  throw new Error("simpleForm is not used for passé composé");
}

function splitEnding(form: string, tense: PracticeTense, index: number): { stem: string; ending: string } {
  if (tense === "imparfait") {
    const ending = IMPERFECT_ENDINGS[index];
    if (!form.endsWith(ending)) throw new Error(`Imparfait ending mismatch: ${form}`);
    return { stem: form.slice(0, -ending.length), ending };
  }
  if (tense === "future") {
    const ending = FUTURE_ENDINGS[index];
    if (!form.endsWith(ending)) throw new Error(`Future ending mismatch: ${form}`);
    return { stem: form.slice(0, -ending.length), ending };
  }
  const special: Record<string, { stem: string; ending: string }> = {
    ai: { stem: "", ending: "ai" },
    as: { stem: "", ending: "as" },
    a: { stem: "", ending: "a" },
    ont: { stem: "", ending: "ont" },
    sont: { stem: "", ending: "sont" },
    vont: { stem: "", ending: "vont" },
    font: { stem: "", ending: "font" },
    est: { stem: "", ending: "est" },
    es: { stem: "", ending: "es" },
    sommes: { stem: "somm", ending: "es" },
    êtes: { stem: "êt", ending: "es" },
    faites: { stem: "fait", ending: "es" },
    refaites: { stem: "refait", ending: "es" },
    défaites: { stem: "défait", ending: "es" },
    dites: { stem: "dit", ending: "es" },
    va: { stem: "v", ending: "a" },
  };
  if (special[form]) return special[form];
  const candidates = [
    ["s", "x", "e"],
    ["es", "s", "x"],
    ["t", "d", "e"],
    ["ons"],
    ["ez", "es"],
    ["ent"],
  ][index];
  const ending = [...candidates].sort((a, b) => b.length - a.length).find((item) => form.endsWith(item) && form.length > item.length);
  if (!ending) return { stem: form.slice(0, -1), ending: form.slice(-1) };
  return { stem: form.slice(0, -ending.length), ending };
}

function agreedForms(verb: VerbConjugation, kind: AgreementKind): string[] {
  if (verb.auxiliary !== "être" || !verb.agreement) return [verb.participle];
  const { m, f, mp, fp } = verb.agreement;
  if (kind === "m") return [m];
  if (kind === "f") return [f];
  if (kind === "mp") return [mp];
  if (kind === "fp") return [fp];
  if (kind === "je-tu") return [m, f];
  if (kind === "nous") return [mp, fp];
  return [m, f, mp, fp];
}

function passePhrases(verb: VerbConjugation, subject: (typeof PASSE_SUBJECTS)[number]): string[] {
  const aux = verb.auxiliary === "être" ? ETRE[subject.index] : AVOIR[subject.index];
  return agreedForms(verb, subject.agreement).map((participle) => `${phrase(subject.label, aux)} ${participle}`);
}

function endingDistractors(correct: string, pool: string[]): string[] {
  const options = unique([correct, ...shuffle(pool.filter((item) => item !== correct))]).slice(0, 4);
  return shuffle(options);
}

function choiceDistractors(correct: string, pool: string[]): string[] {
  const wrong = unique(pool.filter((item) => item !== correct));
  return shuffle([correct, ...shuffle(wrong).slice(0, 3)]);
}

function agreementNote(verb: VerbConjugation, kind: AgreementKind): string | undefined {
  if (verb.auxiliary !== "être" || !verb.agreement) return undefined;
  if (kind === "je-tu") return `A man writes ${verb.agreement.m}. A woman writes ${verb.agreement.f}.`;
  if (kind === "nous") return `A group of men or a mixed group writes ${verb.agreement.mp}. A group of women writes ${verb.agreement.fp}.`;
  if (kind === "vous") {
    return `Vous can agree as ${verb.agreement.m}, ${verb.agreement.f}, ${verb.agreement.mp}, or ${verb.agreement.fp}.`;
  }
  return "This verb takes être, and the past participle agrees with the subject.";
}

function makeSimpleCard(
  verb: VerbConjugation,
  tense: PracticeTense,
  subject: (typeof SIX_SUBJECTS)[number],
  style: QuestionStyle,
  serial: number,
): VerbCard {
  const form = simpleForm(verb, tense, subject.index);
  const forms = [0, 1, 2, 3, 4, 5].map((index) => simpleForm(verb, tense, index));
  const split = splitEnding(form, tense, subject.index);
  const endingPool = forms.map((item, index) => splitEnding(item, tense, index).ending);
  const fullPool = SIX_SUBJECTS.flatMap((item) => simpleAccepted(item.label, simpleForm(verb, tense, item.index)));
  const accepted = simpleAccepted(subject.label, form);
  const card: VerbCard = {
    id: `${tense}-${verb.infinitive}-${subject.label}-${style}-${serial}`,
    tense,
    style,
    infinitive: verb.infinitive,
    subject: subject.label,
    prompt: `${subject.label} · ${verb.infinitive}`,
    preferred: accepted[0],
    accepted,
  };
  if (style === "ending") {
    card.stem = split.stem;
    card.ending = split.ending;
    card.endingOptions = endingDistractors(split.ending, endingPool);
    const lead = subject.label === "je" && split.stem === "" ? "j'" : `${subject.label} ${split.stem}`;
    card.prompt = `${lead}___`;
  }
  if (style === "choice") {
    card.choices = choiceDistractors(accepted[0], fullPool.filter((item) => !accepted.includes(item)));
  }
  return card;
}

function makePasseCard(
  verb: VerbConjugation,
  subject: (typeof PASSE_SUBJECTS)[number],
  style: QuestionStyle,
  serial: number,
): VerbCard {
  const accepted = passePhrases(verb, subject);
  const preferred = accepted[0];
  const aux = verb.auxiliary === "être" ? ETRE[subject.index] : AVOIR[subject.index];
  const participles = agreedForms(verb, subject.agreement);
  const participle = participles[0];
  const otherAux = [...AVOIR, ...ETRE];
  const participlePool =
    verb.agreement && verb.auxiliary === "être"
      ? [verb.agreement.m, verb.agreement.f, verb.agreement.mp, verb.agreement.fp, verb.infinitive]
      : [verb.participle, `${verb.participle}e`, `${verb.participle}s`, verb.infinitive.replace(/er$/, "é").replace(/ir$/, "i").replace(/re$/, "u")];
  const card: VerbCard = {
    id: `passe-compose-${verb.infinitive}-${subject.label}-${style}-${serial}`,
    tense: "passe-compose",
    style,
    infinitive: verb.infinitive,
    subject: subject.label,
    prompt: `${subject.label} · ${verb.infinitive}`,
    preferred,
    accepted,
    note: agreementNote(verb, subject.agreement),
  };
  if (style === "ending") {
    card.aux = aux;
    card.participle = participle;
    card.acceptedParticiples = participles;
    card.auxOptions = endingDistractors(aux, otherAux);
    const wrongParts = participlePool.filter((item) => !participles.includes(item));
    const optionCount = Math.max(4, participles.length);
    card.participleOptions = shuffle(unique([...participles, ...shuffle(wrongParts)]).slice(0, optionCount));
    card.prompt = `${subject.label} · auxiliary and participle`;
    if (subject.agreement === "je-tu" || subject.agreement === "nous" || subject.agreement === "vous") {
      card.note = agreementNote(verb, subject.agreement);
    }
  }
  if (style === "choice") {
    const wrong = [
      `${phrase(subject.label, verb.auxiliary === "être" ? AVOIR[subject.index] : ETRE[subject.index])} ${participle}`,
      `${phrase(subject.label, aux)} ${verb.infinitive}`,
      `${phrase(subject.label, aux)} ${verb.auxiliary === "être" && verb.agreement ? verb.agreement.m : `${verb.participle}s`}`,
    ];
    if (subject.agreement === "f" && verb.agreement) {
      wrong.push(`${phrase(subject.label, aux)} ${verb.agreement.m}`);
    }
    if (subject.agreement === "fp" && verb.agreement) {
      wrong.push(`${phrase(subject.label, aux)} ${verb.agreement.mp}`);
    }
    const pool = [...wrong, ...PASSE_SUBJECTS.flatMap((item) => passePhrases(verb, item))].filter(
      (item) => !accepted.includes(item),
    );
    card.choices = choiceDistractors(preferred, pool);
  }
  return card;
}

export function cardsForTense(tense: PracticeTense): VerbCard[] {
  const styles: QuestionStyle[] = ["type", "ending", "choice"];
  const cards: VerbCard[] = [];
  let serial = 0;
  if (tense === "passe-compose") {
    const pairs = shuffle(PRACTICE_VERBS.flatMap((infinitive) => PASSE_SUBJECTS.map((subject) => ({ infinitive, subject }))));
    for (const pair of pairs) {
      const verb = verbOrThrow(pair.infinitive);
      cards.push(makePasseCard(verb, pair.subject, styles[serial % 3], serial));
      serial += 1;
    }
    return cards;
  }
  const pairs = shuffle(PRACTICE_VERBS.flatMap((infinitive) => SIX_SUBJECTS.map((subject) => ({ infinitive, subject }))));
  for (const pair of pairs) {
    const verb = verbOrThrow(pair.infinitive);
    cards.push(makeSimpleCard(verb, tense, pair.subject, styles[serial % 3], serial));
    serial += 1;
  }
  return cards;
}

export function normalizeAnswer(value: string): string {
  return value.trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ");
}

export function stripAccents(value: string): string {
  return value.normalize("NFD").replace(/\p{M}/gu, "");
}

export type CheckResult = "right" | "close" | "wrong";

export function checkTypedAnswer(input: string, accepted: string[]): { result: CheckResult; shown: string } {
  const typed = normalizeAnswer(input);
  const exact = accepted.find((item) => normalizeAnswer(item) === typed);
  if (exact) return { result: "right", shown: exact };
  const close = accepted.find((item) => stripAccents(normalizeAnswer(item)) === stripAccents(typed));
  if (close && typed.length > 0) return { result: "close", shown: close };
  return { result: "wrong", shown: accepted[0] };
}
