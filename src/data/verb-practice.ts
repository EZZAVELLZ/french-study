import { vocabulary } from "./catalog";
import { ALLER_PRESENT, conjugationFor, withSubject, type VerbConjugation } from "./conjugations";
import {
  compoundRows,
  conditionalForms,
  conditionnelPasseAuxiliary,
  futurAnterieurAuxiliary,
  imperativeForms,
  passeSimpleForms,
  plusQueParfaitAuxiliary,
  subjunctiveForms,
} from "./verb-tenses";

export const PRACTICE_TENSES = [
  { id: "present", label: "Present" },
  { id: "passe-compose", label: "Passé composé" },
  { id: "imparfait", label: "Imparfait" },
  { id: "future", label: "Futur simple" },
  { id: "futur-proche", label: "Futur proche" },
] as const;

export type PracticeTense = (typeof PRACTICE_TENSES)[number]["id"];
export type StudyTense =
  | PracticeTense
  | "participle"
  | "plus-que-parfait"
  | "passe-simple"
  | "futur-anterieur"
  | "conditionnel"
  | "conditionnel-passe"
  | "subjonctif"
  | "imperatif";
export type QuestionStyle = "type" | "ending" | "choice";
export type TestQuestion = "present" | "participle" | "passe-compose" | "future" | "futur-proche" | "imparfait";

const IRREGULAR_VERBS = [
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
] as const;

const FAMILY_VERBS = [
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

const NOTE_REGULARS = [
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
  tense: PracticeTense | "participle";
  question: TestQuestion;
  style: QuestionStyle;
  infinitive: string;
  subject: string;
  prompt: string;
  preferred: string;
  accepted: string[];
  english: string;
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

export type StudyRow = { subject: string; form: string; english: string };

export type StudySheet = {
  infinitive: string;
  english: string;
  group: string;
  present: StudyRow[];
  imparfait: StudyRow[];
  future: StudyRow[];
  futurProche: StudyRow[];
  participle: string;
  participleEnglish: string;
  agreement?: string;
  passeCompose: StudyRow[];
  plusQueParfait: StudyRow[];
  passeSimple: StudyRow[];
  futurAnterieur: StudyRow[];
  conditionnel: StudyRow[];
  conditionnelPasse: StudyRow[];
  subjonctif: StudyRow[];
  imperatif: StudyRow[];
  auxiliary: "avoir" | "être";
};

function verbOrThrow(infinitive: string): VerbConjugation {
  const verb = conjugationFor(infinitive);
  if (!verb) throw new Error(`Missing conjugation for ${infinitive}`);
  if (!verb.future) throw new Error(`Missing future for ${infinitive}`);
  return verb;
}

function isRegularEr(verb: VerbConjugation): boolean {
  if (!verb.infinitive.endsWith("er")) return false;
  if (verb.infinitive === "aller" || verb.infinitive === "envoyer") return false;
  return verb.present[3].endsWith("ons") && verb.present[4].endsWith("ez") && verb.present[5].endsWith("ent");
}

function isRegularIr(verb: VerbConjugation): boolean {
  return verb.infinitive.endsWith("ir") && verb.present[3].endsWith("issons") && verb.participle.endsWith("i");
}

function isRegularRe(verb: VerbConjugation): boolean {
  if (!verb.infinitive.endsWith("re")) return false;
  const stem = verb.infinitive.slice(0, -2);
  return (
    verb.present[0] === `${stem}s` &&
    verb.present[2] === stem &&
    verb.present[3] === `${stem}ons` &&
    verb.present[5] === `${stem}ent` &&
    verb.participle === `${stem}u`
  );
}

function regularGroup(verb: VerbConjugation): string | null {
  if (isRegularEr(verb)) return "Regular -er";
  if (isRegularIr(verb)) return "Regular -ir";
  if (isRegularRe(verb)) return "Regular -re";
  return null;
}

function bookVerbNames(): string[] {
  return [...new Set(vocabulary.filter((item) => item.category === "verb").map((item) => item.french))];
}

function buildPracticeVerbs(): string[] {
  const names = new Set<string>([...NOTE_REGULARS, ...IRREGULAR_VERBS, ...FAMILY_VERBS]);
  for (const name of bookVerbNames()) {
    const verb = conjugationFor(name);
    if (verb && regularGroup(verb)) names.add(name);
  }
  return [...names].sort((a, b) => a.localeCompare(b, "fr"));
}

export const PRACTICE_VERBS = buildPracticeVerbs();

export function verbGroup(infinitive: string): string {
  if ((IRREGULAR_VERBS as readonly string[]).includes(infinitive)) return "Irregular";
  if ((FAMILY_VERBS as readonly string[]).includes(infinitive)) return "Irregular family";
  const verb = conjugationFor(infinitive);
  return (verb && regularGroup(verb)) || "Verb";
}

export function isRegularVerb(infinitive: string): boolean {
  const group = verbGroup(infinitive);
  return group.startsWith("Regular");
}

export function randomPracticeVerb(): string {
  return PRACTICE_VERBS[Math.floor(Math.random() * PRACTICE_VERBS.length)];
}

const EXTRA_ENGLISH: Record<string, string> = {
  décrire: "to describe",
  défaire: "to undo",
  grandir: "to grow",
  inscrire: "to register",
  maintenir: "to maintain",
  refaire: "to redo",
  remplir: "to fill",
  repartir: "to leave again",
};

const IRREGULAR_ENGLISH: Record<string, { third?: string; past: string; participle: string; ing?: string }> = {
  be: { third: "is", past: "was", participle: "been", ing: "being" },
  have: { third: "has", past: "had", participle: "had", ing: "having" },
  go: { third: "goes", past: "went", participle: "gone" },
  do: { third: "does", past: "did", participle: "done" },
  make: { past: "made", participle: "made" },
  can: { third: "can", past: "could", participle: "been able", ing: "being able" },
  must: { third: "must", past: "had to", participle: "had to", ing: "having to" },
  know: { past: "knew", participle: "known" },
  see: { past: "saw", participle: "seen" },
  come: { past: "came", participle: "come" },
  take: { past: "took", participle: "taken" },
  put: { past: "put", participle: "put", ing: "putting" },
  say: { third: "says", past: "said", participle: "said" },
  tell: { past: "told", participle: "told" },
  read: { past: "read", participle: "read" },
  write: { past: "wrote", participle: "written" },
  drink: { past: "drank", participle: "drunk" },
  leave: { past: "left", participle: "left" },
  learn: { past: "learnt", participle: "learnt" },
  understand: { past: "understood", participle: "understood" },
  become: { past: "became", participle: "become" },
  hold: { past: "held", participle: "held" },
  keep: { past: "kept", participle: "kept" },
  buy: { past: "bought", participle: "bought" },
  choose: { past: "chose", participle: "chosen" },
  cost: { past: "cost", participle: "cost" },
  cut: { past: "cut", participle: "cut", ing: "cutting" },
  find: { past: "found", participle: "found" },
  forget: { past: "forgot", participle: "forgotten", ing: "forgetting" },
  forgive: { past: "forgave", participle: "forgiven" },
  give: { past: "gave", participle: "given" },
  grow: { past: "grew", participle: "grown" },
  hear: { past: "heard", participle: "heard" },
  lose: { past: "lost", participle: "lost" },
  meet: { past: "met", participle: "met" },
  pay: { past: "paid", participle: "paid" },
  sell: { past: "sold", participle: "sold" },
  sleep: { past: "slept", participle: "slept" },
  speak: { past: "spoke", participle: "spoken" },
  spend: { past: "spent", participle: "spent" },
  throw: { past: "threw", participle: "thrown" },
  eat: { past: "ate", participle: "eaten" },
  get: { past: "got", participle: "got", ing: "getting" },
  undo: { third: "undoes", past: "undid", participle: "undone" },
  redo: { third: "redoes", past: "redid", participle: "redone" },
  run: { past: "ran", participle: "run", ing: "running" },
};

const DOUBLE_ENGLISH = new Set(["prefer", "regret", "travel", "program"]);

function englishFor(infinitive: string): string {
  return (
    EXTRA_ENGLISH[infinitive] ??
    vocabulary.find((item) => item.category === "verb" && item.french === infinitive)?.english ??
    ""
  );
}

function englishBase(infinitive: string): string {
  const gloss = englishFor(infinitive);
  if (infinitive === "pouvoir") return "can";
  if (infinitive === "devoir") return "must";
  const first = gloss.split(/,|;/)[0]?.trim() ?? "";
  return first.replace(/^to /, "").replace(/\s*\(.*\)$/, "").trim();
}

function splitEnglish(base: string): { head: string; rest: string } {
  const [head, ...rest] = base.split(" ");
  return { head, rest: rest.join(" ") };
}

function thirdPerson(head: string): string {
  const irregular = IRREGULAR_ENGLISH[head]?.third;
  if (irregular) return irregular;
  if (/(s|sh|ch|x|o|z)$/.test(head)) return `${head}es`;
  if (/[^aeiou]y$/.test(head)) return `${head.slice(0, -1)}ies`;
  return `${head}s`;
}

function pastEnglish(head: string): string {
  const irregular = IRREGULAR_ENGLISH[head]?.past;
  if (irregular) return irregular;
  if (head.endsWith("e")) return `${head}d`;
  if (/[^aeiou]y$/.test(head)) return `${head.slice(0, -1)}ied`;
  if (DOUBLE_ENGLISH.has(head)) return `${head}${head.slice(-1)}ed`;
  return `${head}ed`;
}

function participleEnglish(head: string): string {
  return IRREGULAR_ENGLISH[head]?.participle ?? pastEnglish(head);
}

function ingEnglish(head: string): string {
  const irregular = IRREGULAR_ENGLISH[head]?.ing;
  if (irregular) return irregular;
  if (head.endsWith("ie")) return `${head.slice(0, -2)}ying`;
  if (head.endsWith("e") && !head.endsWith("ee")) return `${head.slice(0, -1)}ing`;
  if (DOUBLE_ENGLISH.has(head)) return `${head}${head.slice(-1)}ing`;
  return `${head}ing`;
}

function withRest(form: string, rest: string): string {
  return rest ? `${form} ${rest}` : form;
}

function subjectEnglish(subject: string): { pronoun: string; third: boolean; plural: boolean } {
  if (subject === "je") return { pronoun: "I", third: false, plural: false };
  if (subject === "tu" || subject === "vous") return { pronoun: "you", third: false, plural: true };
  if (subject === "il") return { pronoun: "he", third: true, plural: false };
  if (subject === "elle") return { pronoun: "she", third: true, plural: false };
  if (subject === "on") return { pronoun: "one", third: true, plural: false };
  if (subject === "il/elle/on") return { pronoun: "he, she, or one", third: true, plural: false };
  if (subject === "nous") return { pronoun: "we", third: false, plural: true };
  return { pronoun: "they", third: false, plural: true };
}

function bePresent(subject: string): string {
  if (subject === "je") return "I am";
  if (subject === "tu" || subject === "vous") return "you are";
  if (subject === "nous") return "we are";
  if (subject === "ils" || subject === "elles" || subject === "ils/elles") return "they are";
  if (subject === "elle") return "she is";
  if (subject === "on") return "one is";
  if (subject === "il") return "he is";
  return "he, she, or one is";
}

function bePast(subject: string): string {
  const who = subjectEnglish(subject);
  if (who.pronoun === "I" || who.third) return `${who.pronoun} was`;
  return `${who.pronoun} were`;
}

export function englishParticiple(infinitive: string): string {
  const { head, rest } = splitEnglish(englishBase(infinitive));
  return withRest(participleEnglish(head), rest);
}

export function englishSentence(infinitive: string, tense: StudyTense, subject: string): string {
  if (tense === "participle") return englishParticiple(infinitive);
  const who = subjectEnglish(subject);
  if (infinitive === "être") {
    if (tense === "present") return bePresent(subject);
    if (tense === "imparfait") return bePast(subject);
    if (tense === "future") return `${who.pronoun} will be`;
    if (tense === "futur-proche") return `${goingTo(subject)} be`;
    if (tense === "plus-que-parfait") return `${who.pronoun} had been`;
    if (tense === "futur-anterieur") return `${who.pronoun} will have been`;
    if (tense === "conditionnel") return `${who.pronoun} would be`;
    if (tense === "conditionnel-passe") return `${who.pronoun} would have been`;
    if (tense === "subjonctif") return `that ${who.pronoun} be`;
    if (tense === "passe-simple") return `${who.pronoun} ${who.pronoun === "I" || who.third ? "was" : "were"}`;
    if (tense === "imperatif") return imperativeEnglish(subject, "be");
    return `${who.pronoun} ${who.pronoun === "I" || who.third ? "was" : "were"}`;
  }
  const { head, rest } = splitEnglish(englishBase(infinitive));
  if (tense === "present") {
    if (infinitive === "pouvoir") return `${who.pronoun} can`;
    if (infinitive === "devoir") return `${who.pronoun} must`;
    const verb = who.third ? thirdPerson(head) : head;
    return `${who.pronoun} ${withRest(verb, rest)}`;
  }
  if (tense === "future") {
    if (infinitive === "pouvoir") return `${who.pronoun} will be able to`;
    if (infinitive === "devoir") return `${who.pronoun} will have to`;
    return `${who.pronoun} will ${withRest(head, rest)}`;
  }
  if (tense === "futur-proche") {
    if (infinitive === "pouvoir") return `${goingTo(subject)} be able to`;
    if (infinitive === "devoir") return `${goingTo(subject)} have to`;
    return `${goingTo(subject)} ${withRest(head, rest)}`;
  }
  if (tense === "imparfait") {
    if (infinitive === "pouvoir") return `${who.pronoun} could`;
    if (infinitive === "devoir") return `${who.pronoun} had to`;
    if (infinitive === "avoir") return `${who.pronoun} had`;
    const was = who.pronoun === "I" || who.third ? "was" : "were";
    return `${who.pronoun} ${was} ${withRest(ingEnglish(head), rest)}`;
  }
  if (tense === "conditionnel") {
    if (infinitive === "pouvoir") return `${who.pronoun} would be able to`;
    if (infinitive === "devoir") return `${who.pronoun} would have to`;
    if (infinitive === "avoir") return `${who.pronoun} would have`;
    return `${who.pronoun} would ${withRest(head, rest)}`;
  }
  if (tense === "conditionnel-passe") {
    if (infinitive === "pouvoir") return `${who.pronoun} would have been able to`;
    if (infinitive === "devoir") return `${who.pronoun} would have had to`;
    if (infinitive === "avoir") return `${who.pronoun} would have had`;
    return `${who.pronoun} would have ${withRest(participleEnglish(head), rest)}`;
  }
  if (tense === "plus-que-parfait") {
    if (infinitive === "pouvoir") return `${who.pronoun} had been able to`;
    if (infinitive === "devoir") return `${who.pronoun} had had to`;
    if (infinitive === "avoir") return `${who.pronoun} had had`;
    return `${who.pronoun} had ${withRest(participleEnglish(head), rest)}`;
  }
  if (tense === "futur-anterieur") {
    if (infinitive === "pouvoir") return `${who.pronoun} will have been able to`;
    if (infinitive === "devoir") return `${who.pronoun} will have had to`;
    if (infinitive === "avoir") return `${who.pronoun} will have had`;
    return `${who.pronoun} will have ${withRest(participleEnglish(head), rest)}`;
  }
  if (tense === "subjonctif") {
    if (infinitive === "pouvoir") return `that ${who.pronoun} can`;
    if (infinitive === "devoir") return `that ${who.pronoun} must`;
    if (infinitive === "avoir") return `that ${who.pronoun} ${who.third ? "has" : "have"}`;
    const verb = who.third ? thirdPerson(head) : head;
    return `that ${who.pronoun} ${withRest(verb, rest)}`;
  }
  if (tense === "imperatif") {
    if (infinitive === "pouvoir") return imperativeEnglish(subject, "be able to");
    if (infinitive === "devoir") return imperativeEnglish(subject, "have to");
    return imperativeEnglish(subject, withRest(head, rest));
  }
  if (infinitive === "pouvoir") {
    const was = who.pronoun === "I" || who.third ? "was" : "were";
    return `${who.pronoun} ${was} able to`;
  }
  if (infinitive === "devoir") return `${who.pronoun} had to`;
  if (tense === "passe-simple") return `${who.pronoun} ${withRest(pastEnglish(head), rest)}`;
  return `${who.pronoun} ${withRest(pastEnglish(head), rest)}`;
}

function imperativeEnglish(subject: string, action: string): string {
  if (subject === "nous") return `let's ${action}`;
  return action;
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

function goingTo(subject: string): string {
  if (subject === "je") return "I am going to";
  if (subject === "tu" || subject === "vous") return "you are going to";
  if (subject === "il") return "he is going to";
  if (subject === "elle") return "she is going to";
  if (subject === "on") return "one is going to";
  if (subject === "il/elle/on") return "he, she, or one is going to";
  if (subject === "nous") return "we are going to";
  return "they are going to";
}

function simpleForm(verb: VerbConjugation, tense: PracticeTense, index: number): string {
  if (tense === "present") return verb.present[index];
  if (tense === "imparfait") return verb.imperfect[index];
  if (tense === "future") return verb.future![index];
  if (tense === "futur-proche") return `${ALLER_PRESENT[index]} ${verb.infinitive}`;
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
    if (!form.endsWith(ending)) throw new Error(`Futur simple ending mismatch: ${form}`);
    return { stem: form.slice(0, -ending.length), ending };
  }
  if (tense === "futur-proche") {
    const ending = ALLER_PRESENT[index];
    if (!form.startsWith(`${ending} `)) throw new Error(`Futur proche form mismatch: ${form}`);
    return { stem: form.slice(ending.length + 1), ending };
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
    ["s", "x", "e", "è"],
    ["es", "s", "x", "ès"],
    ["t", "d", "e", "è"],
    ["ons"],
    ["ez", "es"],
    ["ent"],
  ][index];
  const ending = [...candidates]
    .sort((a, b) => b.length - a.length)
    .find((item) => form.endsWith(item) && form.length > item.length);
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
  return shuffle(unique([correct, ...shuffle(pool.filter((item) => item !== correct))]).slice(0, 4));
}

function choiceDistractors(correct: string, pool: string[]): string[] {
  const wrong = unique(pool.filter((item) => item !== correct));
  return shuffle([correct, ...shuffle(wrong).slice(0, 3)]);
}

function agreementNote(verb: VerbConjugation, kind: AgreementKind): string | undefined {
  if (verb.auxiliary !== "être" || !verb.agreement) return undefined;
  if (kind === "je-tu") return `A man writes ${verb.agreement.m}. A woman writes ${verb.agreement.f}.`;
  if (kind === "nous") {
    return `A group of men or a mixed group writes ${verb.agreement.mp}. A group of women writes ${verb.agreement.fp}.`;
  }
  if (kind === "vous") {
    return `Vous can agree as ${verb.agreement.m}, ${verb.agreement.f}, ${verb.agreement.mp}, or ${verb.agreement.fp}.`;
  }
  return "This verb takes être, and the past participle agrees with the subject.";
}

function makeSimpleCard(
  verb: VerbConjugation,
  tense: PracticeTense,
  question: TestQuestion,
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
    id: `${question}-${verb.infinitive}-${subject.label}-${style}-${serial}`,
    tense,
    question,
    style,
    infinitive: verb.infinitive,
    subject: subject.label,
    prompt: `${subject.label} · ${verb.infinitive}`,
    preferred: accepted[0],
    accepted,
    english: englishSentence(verb.infinitive, tense, subject.label),
  };
  if (style === "ending") {
    card.stem = split.stem;
    card.ending = split.ending;
    card.endingOptions = endingDistractors(split.ending, endingPool);
    if (tense === "futur-proche") {
      card.prompt = `${subject.label} ___ ${verb.infinitive}`;
    } else {
      const lead = subject.label === "je" && split.stem === "" ? "j'" : `${subject.label} ${split.stem}`;
      card.prompt = `${lead}___`;
    }
  }
  if (style === "choice") {
    const otherFuture =
      tense === "future" || tense === "futur-proche"
        ? SIX_SUBJECTS.flatMap((item) =>
            simpleAccepted(item.label, simpleForm(verb, tense === "future" ? "futur-proche" : "future", item.index)),
          )
        : [];
    card.choices = choiceDistractors(accepted[0], [
      ...otherFuture,
      ...fullPool.filter((item) => !accepted.includes(item)),
    ]);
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
      : [
          verb.participle,
          `${verb.participle}e`,
          `${verb.participle}s`,
          verb.infinitive.replace(/er$/, "é").replace(/ir$/, "i").replace(/re$/, "u"),
        ];
  const card: VerbCard = {
    id: `passe-compose-${verb.infinitive}-${subject.label}-${style}-${serial}`,
    tense: "passe-compose",
    question: "passe-compose",
    style,
    infinitive: verb.infinitive,
    subject: subject.label,
    prompt: `${subject.label} · ${verb.infinitive}`,
    preferred,
    accepted,
    english: englishSentence(verb.infinitive, "passe-compose", subject.label),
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
  }
  if (style === "choice") {
    const wrong = [
      `${phrase(subject.label, verb.auxiliary === "être" ? AVOIR[subject.index] : ETRE[subject.index])} ${participle}`,
      `${phrase(subject.label, aux)} ${verb.infinitive}`,
      `${phrase(subject.label, aux)} ${
        verb.auxiliary === "être" && verb.agreement ? verb.agreement.m : `${verb.participle}s`
      }`,
    ];
    if (subject.agreement === "f" && verb.agreement) wrong.push(`${phrase(subject.label, aux)} ${verb.agreement.m}`);
    if (subject.agreement === "fp" && verb.agreement) wrong.push(`${phrase(subject.label, aux)} ${verb.agreement.mp}`);
    const pool = [...wrong, ...PASSE_SUBJECTS.flatMap((item) => passePhrases(verb, item))].filter(
      (item) => !accepted.includes(item),
    );
    card.choices = choiceDistractors(preferred, pool);
  }
  return card;
}

function participleEnding(participle: string): string {
  const endings = ["ées", "és", "ée", "es", "is", "it", "us", "é", "i", "u", "s", "t"];
  return endings.find((ending) => participle.endsWith(ending)) ?? participle.slice(-1);
}

function makeParticipleCard(verb: VerbConjugation, style: QuestionStyle): VerbCard {
  const accepted = [verb.participle];
  const ending = participleEnding(verb.participle);
  const stem = verb.participle.slice(0, verb.participle.length - ending.length);
  const card: VerbCard = {
    id: `participle-${verb.infinitive}-${style}`,
    tense: "participle",
    question: "participle",
    style,
    infinitive: verb.infinitive,
    subject: "",
    prompt: `Past participle of ${verb.infinitive}`,
    preferred: verb.participle,
    accepted,
    english: englishParticiple(verb.infinitive),
    note:
      verb.auxiliary === "être" && verb.agreement
        ? `The dictionary form is ${verb.agreement.m}. In the passé composé it agrees: ${verb.agreement.m}, ${verb.agreement.f}, ${verb.agreement.mp}, ${verb.agreement.fp}.`
        : undefined,
  };
  if (style === "ending") {
    card.stem = stem;
    card.ending = ending;
    card.endingOptions = endingDistractors(ending, ["é", "i", "u", "is", "it", "ert", ending]);
    card.prompt = `${stem}___`;
  }
  if (style === "choice") {
    card.choices = choiceDistractors(verb.participle, [
      verb.participle,
      verb.infinitive,
      verb.present[0],
      `${verb.participle}s`,
      verb.future![0],
    ]);
  }
  return card;
}

const STYLES: QuestionStyle[] = ["type", "ending", "choice"];

export function verbsInGroup(group: "Regular -er" | "Regular -ir" | "Regular -re" | "Irregular"): string[] {
  if (group === "Irregular") {
    return PRACTICE_VERBS.filter((verb) => {
      const label = verbGroup(verb);
      return label === "Irregular" || label === "Irregular family";
    });
  }
  return PRACTICE_VERBS.filter((verb) => verbGroup(verb) === group);
}

function regularItem(infinitive: string, question: TestQuestion, style: QuestionStyle, serial: number): VerbCard {
  const verb = verbOrThrow(infinitive);
  if (question === "participle") return makeParticipleCard(verb, style);
  if (question === "passe-compose") {
    const subject = PASSE_SUBJECTS[serial % PASSE_SUBJECTS.length];
    return makePasseCard(verb, subject, style, serial);
  }
  const subject = SIX_SUBJECTS[serial % SIX_SUBJECTS.length];
  return makeSimpleCard(verb, question, question, subject, style, serial);
}

export function regularStructureDeck(): VerbCard[] {
  const families = [
    ["parler", ...verbsInGroup("Regular -er").filter((verb) => verb !== "parler")],
    ["finir", ...verbsInGroup("Regular -ir").filter((verb) => verb !== "finir")],
    ["vendre", ...verbsInGroup("Regular -re").filter((verb) => verb !== "vendre")],
  ];
  const patterns: TestQuestion[] = ["present", "participle", "passe-compose", "futur-proche", "future", "imparfait"];
  const cards: VerbCard[] = [];
  let serial = 0;
  const rounds = Math.max(...families.map((family) => family.length));
  for (let round = 0; round < rounds; round += 1) {
    for (const family of families) {
      const infinitive = family[round];
      if (!infinitive) continue;
      const question = patterns[serial % patterns.length];
      const style = STYLES[serial % STYLES.length];
      cards.push(regularItem(infinitive, question, style, serial));
      serial += 1;
    }
  }
  return cards;
}

export function testItemsForVerb(infinitive: string, question: TestQuestion): VerbCard[] {
  const verb = verbOrThrow(infinitive);
  if (question === "participle") {
    return [makeParticipleCard(verb, "type")];
  }
  if (question === "passe-compose") {
    return PASSE_SUBJECTS.map((subject, index) => makePasseCard(verb, subject, STYLES[index % 3], index));
  }
  const tense: PracticeTense = question;
  return SIX_SUBJECTS.map((subject, index) => makeSimpleCard(verb, tense, question, subject, STYLES[index % 3], index));
}

function simpleRows(verb: VerbConjugation, tense: PracticeTense): StudyRow[] {
  return SIX_SUBJECTS.map((subject) => ({
    subject: subject.label,
    form: phrase(subject.label, simpleForm(verb, tense, subject.index)),
    english: englishSentence(verb.infinitive, tense, subject.label),
  }));
}

function conjugatedRows(
  verb: VerbConjugation,
  tense: StudyTense,
  forms: readonly string[],
  prefix = "",
): StudyRow[] {
  return SIX_SUBJECTS.map((subject) => {
    const form = forms[subject.index];
    const spokenForm = phrase(subject.label, form);
    const spoken = prefix
      ? `${prefix === "que " && /^[aeiouàâäéèêëîïôùûüh]/i.test(spokenForm) ? "qu'" : prefix}${spokenForm}`
      : spokenForm;
    return {
      subject: subject.label,
      form: spoken,
      english: englishSentence(verb.infinitive, tense, subject.label),
    };
  });
}

function compoundStudyRows(
  verb: VerbConjugation,
  tense: "plus-que-parfait" | "futur-anterieur" | "conditionnel-passe",
  auxiliary: readonly string[],
): StudyRow[] {
  return compoundRows(verb, auxiliary as VerbConjugation["present"]).map((row) => ({
    ...row,
    english: englishSentence(verb.infinitive, tense, row.subject),
  }));
}

function imperativeRows(verb: VerbConjugation): StudyRow[] {
  const forms = imperativeForms(verb);
  return [
    { subject: "tu", form: forms.tu, english: englishSentence(verb.infinitive, "imperatif", "tu") },
    { subject: "nous", form: forms.nous, english: englishSentence(verb.infinitive, "imperatif", "nous") },
    { subject: "vous", form: forms.vous, english: englishSentence(verb.infinitive, "imperatif", "vous") },
  ];
}

function passeRows(verb: VerbConjugation): StudyRow[] {
  if (verb.auxiliary !== "être" || !verb.agreement) {
    return SIX_SUBJECTS.map((subject) => ({
      subject: subject.label,
      form: `${phrase(subject.label, AVOIR[subject.index])} ${verb.participle}`,
      english: englishSentence(verb.infinitive, "passe-compose", subject.label),
    }));
  }
  const { m, f, mp, fp } = verb.agreement;
  return [
    { subject: "je", form: `je suis ${m} / ${f}`, english: englishSentence(verb.infinitive, "passe-compose", "je") },
    { subject: "tu", form: `tu es ${m} / ${f}`, english: englishSentence(verb.infinitive, "passe-compose", "tu") },
    { subject: "il", form: `il est ${m}`, english: englishSentence(verb.infinitive, "passe-compose", "il") },
    { subject: "elle", form: `elle est ${f}`, english: englishSentence(verb.infinitive, "passe-compose", "elle") },
    { subject: "on", form: `on est ${m}`, english: englishSentence(verb.infinitive, "passe-compose", "on") },
    { subject: "nous", form: `nous sommes ${mp} / ${fp}`, english: englishSentence(verb.infinitive, "passe-compose", "nous") },
    { subject: "vous", form: `vous êtes ${m} / ${f} / ${mp} / ${fp}`, english: englishSentence(verb.infinitive, "passe-compose", "vous") },
    { subject: "ils", form: `ils sont ${mp}`, english: englishSentence(verb.infinitive, "passe-compose", "ils") },
    { subject: "elles", form: `elles sont ${fp}`, english: englishSentence(verb.infinitive, "passe-compose", "elles") },
  ];
}

export function studySheet(infinitive: string): StudySheet {
  const verb = verbOrThrow(infinitive);
  return {
    infinitive,
    english: englishFor(infinitive),
    group: verbGroup(infinitive),
    present: simpleRows(verb, "present"),
    imparfait: simpleRows(verb, "imparfait"),
    future: simpleRows(verb, "future"),
    futurProche: simpleRows(verb, "futur-proche"),
    participle: verb.participle,
    participleEnglish: englishParticiple(verb.infinitive),
    agreement:
      verb.auxiliary === "être" && verb.agreement
        ? `${verb.agreement.m}, ${verb.agreement.f}, ${verb.agreement.mp}, ${verb.agreement.fp}`
        : undefined,
    passeCompose: passeRows(verb),
    plusQueParfait: compoundStudyRows(verb, "plus-que-parfait", plusQueParfaitAuxiliary(verb)),
    passeSimple: conjugatedRows(verb, "passe-simple", passeSimpleForms(verb)),
    futurAnterieur: compoundStudyRows(verb, "futur-anterieur", futurAnterieurAuxiliary(verb)),
    conditionnel: conjugatedRows(verb, "conditionnel", conditionalForms(verb)),
    conditionnelPasse: compoundStudyRows(verb, "conditionnel-passe", conditionnelPasseAuxiliary(verb)),
    subjonctif: conjugatedRows(verb, "subjonctif", subjunctiveForms(verb), "que "),
    imperatif: imperativeRows(verb),
    auxiliary: verb.auxiliary,
  };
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
