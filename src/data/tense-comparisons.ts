import { conjugationFor, withSubject, type VerbConjugation } from "./conjugations";
import { englishParticiple, englishSentence, type StudyTense } from "./verb-practice";
import {
  conditionalForms,
  conditionnelPasseAuxiliary,
  futurAnterieurAuxiliary,
  imperativeForms,
  passeSimpleForms,
  plusQueParfaitAuxiliary,
  subjunctiveForms,
} from "./verb-tenses";

export type ComparisonTense =
  | StudyTense
  | "futur-simple"
  | "si-clauses";

export type ComparisonLine = {
  label: string;
  french: string;
  english: string;
};

export type TenseComparisonData = {
  tense: string;
  verb: string;
  explanation: string;
  lines: ComparisonLine[];
};

const REUSABLE_VERB = "manger";
const AWKWARD = new Set(["être", "avoir", "pouvoir", "devoir", "vouloir", "savoir", "connaître", "naître", "mourir", "arriver"]);

const ALLER_PRESENT = ["vais", "vas", "va", "allons", "allez", "vont"] as const;
const AVOIR_PRESENT = ["ai", "as", "a", "avons", "avez", "ont"] as const;
const ETRE_PRESENT = ["suis", "es", "est", "sommes", "êtes", "sont"] as const;

type Person = "je" | "tu" | "il" | "elle" | "on" | "nous" | "vous" | "ils" | "elles";

function personIndex(subject: Person): number {
  if (subject === "je") return 0;
  if (subject === "tu") return 1;
  if (subject === "il" || subject === "elle" || subject === "on") return 2;
  if (subject === "nous") return 3;
  if (subject === "vous") return 4;
  return 5;
}

function comparisonVerb(infinitive: string): string {
  if (!infinitive || AWKWARD.has(infinitive) || !conjugationFor(infinitive)) return REUSABLE_VERB;
  return infinitive;
}

function verbOrManger(infinitive: string): VerbConjugation {
  const found = conjugationFor(infinitive) ?? conjugationFor(REUSABLE_VERB);
  if (!found) throw new Error("Missing comparison verb");
  return found;
}

function participleFor(verb: VerbConjugation, subject: Person): string {
  if (verb.auxiliary !== "être" || !verb.agreement) return verb.participle;
  const { m, f, mp, fp } = verb.agreement;
  if (subject === "je" || subject === "tu") return `${m} / ${f}`;
  if (subject === "elle") return f;
  if (subject === "elles") return fp;
  if (subject === "nous") return `${mp} / ${fp}`;
  if (subject === "vous") return `${m} / ${f} / ${mp} / ${fp}`;
  if (subject === "ils") return mp;
  return m;
}

function compound(verb: VerbConjugation, subject: Person, auxiliary: string): string {
  return `${withSubject(subject, auxiliary)} ${participleFor(verb, subject)}`;
}

function simple(subject: Person, form: string): string {
  return withSubject(subject, form);
}

function frenchLine(verb: VerbConjugation, tense: StudyTense | "infinitive", subject: Person): string {
  const index = personIndex(subject);
  if (tense === "infinitive") return verb.infinitive;
  if (tense === "participle") {
    if (verb.auxiliary === "être" && verb.agreement) return `${verb.agreement.m} / ${verb.agreement.f}`;
    return verb.participle;
  }
  if (tense === "present") return simple(subject, verb.present[index]);
  if (tense === "imparfait") return simple(subject, verb.imperfect[index]);
  if (tense === "future") return simple(subject, verb.future?.[index] ?? verb.infinitive);
  if (tense === "futur-proche") return `${simple(subject, ALLER_PRESENT[index])} ${verb.infinitive}`;
  if (tense === "passe-simple") return simple(subject, passeSimpleForms(verb)[index]);
  if (tense === "conditionnel") return simple(subject, conditionalForms(verb)[index]);
  if (tense === "subjonctif") {
    const spoken = simple(subject, subjunctiveForms(verb)[index]);
    const lead = /^[aeiouàâäéèêëîïôùûüh]/i.test(spoken) || spoken.startsWith("j'") ? "qu'" : "que ";
    return `Il faut ${lead}${spoken}`;
  }
  if (tense === "imperatif") {
    const forms = imperativeForms(verb);
    if (subject === "nous") return forms.nous;
    if (subject === "vous") return forms.vous;
    return forms.tu;
  }
  if (tense === "passe-compose") {
    const auxiliary = verb.auxiliary === "être" ? ETRE_PRESENT[index] : AVOIR_PRESENT[index];
    return compound(verb, subject, auxiliary);
  }
  if (tense === "plus-que-parfait") return compound(verb, subject, plusQueParfaitAuxiliary(verb)[index]);
  if (tense === "futur-anterieur") return compound(verb, subject, futurAnterieurAuxiliary(verb)[index]);
  if (tense === "conditionnel-passe") return compound(verb, subject, conditionnelPasseAuxiliary(verb)[index]);
  return verb.infinitive;
}

function englishLine(verb: VerbConjugation, tense: StudyTense | "infinitive", subject: Person): string {
  if (tense === "infinitive") return `to ${verb.infinitive === REUSABLE_VERB ? "eat" : englishBaseGuess(verb.infinitive)}`;
  if (tense === "participle") return englishParticiple(verb.infinitive);
  if (tense === "subjonctif") {
    const meaning = englishSentence(verb.infinitive, "subjonctif", subject);
    return `it is necessary ${meaning}`;
  }
  return englishSentence(verb.infinitive, tense, subject);
}

function englishBaseGuess(infinitive: string): string {
  const sentence = englishSentence(infinitive, "present", "je");
  return sentence.replace(/^I /, "");
}

function withTail(french: string, english: string, frenchTail: string, englishTail: string): ComparisonLine {
  return {
    label: "",
    french: `${french} ${frenchTail}`,
    english: `${english} ${englishTail}`,
  };
}

function line(
  verb: VerbConjugation,
  label: string,
  tense: StudyTense | "infinitive",
  subject: Person,
  tail?: { french: string; english: string },
): ComparisonLine {
  const french = frenchLine(verb, tense, subject);
  const english = englishLine(verb, tense, subject);
  if (!tail) return { label, french, english };
  const built = withTail(french, english, tail.french, tail.english);
  return { ...built, label };
}

const ARRIVED = { french: "quand elle est arrivée", english: "when she arrived" };
const ARRIVES = { french: "quand elle arrivera", english: "when she arrives" };

function normalizeTense(tense: string): ComparisonTense {
  if (tense === "future" || tense === "futur-simple" || tense === "Futur simple") return "future";
  if (tense === "Présent" || tense === "present" || tense === "Present") return "present";
  if (tense === "Past participle" || tense === "participle") return "participle";
  if (tense === "Passé composé" || tense === "passe-compose") return "passe-compose";
  if (tense === "Imparfait" || tense === "imparfait") return "imparfait";
  if (tense === "Plus-que-parfait" || tense === "plus-que-parfait") return "plus-que-parfait";
  if (tense === "Passé simple" || tense === "passe-simple") return "passe-simple";
  if (tense === "Futur proche" || tense === "futur-proche") return "futur-proche";
  if (tense === "Futur antérieur" || tense === "futur-anterieur") return "futur-anterieur";
  if (tense === "Conditionnel" || tense === "conditionnel") return "conditionnel";
  if (tense === "Conditionnel passé" || tense === "conditionnel-passe") return "conditionnel-passe";
  if (tense === "Subjonctif" || tense === "subjonctif") return "subjonctif";
  if (tense === "Impératif" || tense === "imperatif") return "imperatif";
  if (tense === "si-clauses" || tense === "Si clauses") return "si-clauses";
  return "present";
}

export function tenseComparison(tense: string, infinitive: string): TenseComparisonData {
  const chosen = comparisonVerb(infinitive);
  const verb = verbOrManger(chosen);
  const kind = normalizeTense(tense);

  if (kind === "present") {
    return {
      tense: "Present",
      verb: chosen,
      explanation: "The present describes what is happening now, or what someone does.",
      lines: [
        line(verb, "Present", "present", "elle", { french: "maintenant", english: "now" }),
        line(verb, "Passé composé", "passe-compose", "tu", { french: "hier", english: "yesterday" }),
        line(verb, "Futur proche", "futur-proche", "nous", { french: "demain", english: "tomorrow" }),
      ],
    };
  }

  if (kind === "participle") {
    return {
      tense: "Past participle",
      verb: chosen,
      explanation: "The past participle is the past form used with avoir or être.",
      lines: [
        line(verb, "Infinitive", "infinitive", "je"),
        line(verb, "Past participle", "participle", "je"),
        line(verb, "Passé composé", "passe-compose", "elle"),
        line(verb, "Plus-que-parfait", "plus-que-parfait", "nous"),
      ],
    };
  }

  if (kind === "passe-compose" || kind === "imparfait" || kind === "plus-que-parfait") {
    const explanation =
      kind === "passe-compose"
        ? "The passé composé describes a completed action in the past."
        : kind === "imparfait"
          ? "The imparfait describes what was happening, or what used to happen."
          : "The plus-que-parfait describes something that had already happened before another event in the past.";
    const subjects: [Person, Person, Person] =
      kind === "passe-compose" ? ["je", "vous", "elles"] : kind === "imparfait" ? ["on", "tu", "ils"] : ["tu", "nous", "ils"];
    return {
      tense: kind === "passe-compose" ? "Passé composé" : kind === "imparfait" ? "Imparfait" : "Plus-que-parfait",
      verb: chosen,
      explanation,
      lines: [
        line(verb, "Passé composé", "passe-compose", subjects[0], ARRIVED),
        line(verb, "Imparfait", "imparfait", subjects[1], ARRIVED),
        line(verb, "Plus-que-parfait", "plus-que-parfait", subjects[2], ARRIVED),
      ],
    };
  }

  if (kind === "passe-simple") {
    return {
      tense: "Passé simple",
      verb: chosen,
      explanation: "The passé simple is a literary past, useful to recognise in reading.",
      lines: [
        line(verb, "Imparfait", "imparfait", "tu"),
        line(verb, "Passé simple", "passe-simple", "il"),
        line(verb, "Passé composé", "passe-compose", "nous"),
      ],
    };
  }

  if (kind === "futur-proche") {
    return {
      tense: "Futur proche",
      verb: chosen,
      explanation: "The futur proche describes what someone is going to do.",
      lines: [
        line(verb, "Present", "present", "elle"),
        line(verb, "Futur proche", "futur-proche", "tu"),
        line(verb, "Futur simple", "future", "ils"),
      ],
    };
  }

  if (kind === "future") {
    return {
      tense: "Futur simple",
      verb: chosen,
      explanation: "The futur simple describes what someone will do.",
      lines: [
        line(verb, "Futur proche", "futur-proche", "vous"),
        line(verb, "Futur simple", "future", "elle"),
        line(verb, "Futur antérieur", "futur-anterieur", "nous"),
      ],
    };
  }

  if (kind === "futur-anterieur") {
    return {
      tense: "Futur antérieur",
      verb: chosen,
      explanation: "The futur antérieur describes what will already have happened by a future moment.",
      lines: [
        line(verb, "Futur simple", "future", "tu", ARRIVES),
        line(verb, "Futur antérieur", "futur-anterieur", "nous", ARRIVES),
        line(verb, "Futur proche", "futur-proche", "ils"),
      ],
    };
  }

  if (kind === "conditionnel") {
    return {
      tense: "Conditionnel",
      verb: chosen,
      explanation: "The conditionnel describes what would happen.",
      lines: [
        line(verb, "Imparfait", "imparfait", "tu"),
        line(verb, "Conditionnel", "conditionnel", "elle"),
        line(verb, "Futur simple", "future", "nous"),
      ],
    };
  }

  if (kind === "conditionnel-passe") {
    return {
      tense: "Conditionnel passé",
      verb: chosen,
      explanation: "The conditionnel passé describes what would have happened.",
      lines: [
        line(verb, "Conditionnel", "conditionnel", "tu"),
        line(verb, "Conditionnel passé", "conditionnel-passe", "elle"),
        line(verb, "Plus-que-parfait", "plus-que-parfait", "ils"),
      ],
    };
  }

  if (kind === "subjonctif") {
    return {
      tense: "Subjonctif",
      verb: chosen,
      explanation: "The subjonctif is a mood used after que for a wish, a doubt, or a necessity.",
      lines: [
        line(verb, "Present", "present", "tu"),
        line(verb, "Subjonctif", "subjonctif", "elle"),
        line(verb, "Subjonctif", "subjonctif", "vous"),
      ],
    };
  }

  if (kind === "imperatif") {
    return {
      tense: "Impératif",
      verb: chosen,
      explanation: "The impératif is a command or a suggestion. It has no je form.",
      lines: [
        line(verb, "Present", "present", "tu"),
        line(verb, "Impératif", "imperatif", "tu"),
        line(verb, "Impératif", "imperatif", "nous"),
        line(verb, "Impératif", "imperatif", "vous"),
      ],
    };
  }

  return {
    tense: "Si clauses",
    verb: chosen,
    explanation: "After si for an unreal present, French uses the imparfait, then the conditionnel.",
    lines: [
      {
        label: "Si clause",
        french: `Si ${frenchLine(verb, "imparfait", "tu")}, ${frenchLine(verb, "conditionnel", "elle")}.`,
        english: `If ${englishLine(verb, "imparfait", "tu")}, ${englishLine(verb, "conditionnel", "elle")}.`,
      },
      {
        label: "Si clause",
        french: `Si ${frenchLine(verb, "imparfait", "nous")}, ${frenchLine(verb, "conditionnel", "ils")}.`,
        english: `If ${englishLine(verb, "imparfait", "nous")}, ${englishLine(verb, "conditionnel", "ils")}.`,
      },
    ],
  };
}

const QUESTION_TENSES = [
  "conditionnel-passe",
  "plus-que-parfait",
  "futur-anterieur",
  "passe-compose",
  "futur-proche",
  "futur-simple",
  "passe-simple",
  "conditionnel",
  "imparfait",
  "present",
] as const;

export function comparisonInfinitiveFromQuestion(id: string): string {
  const tense = QUESTION_TENSES.find((item) => id.endsWith(`-${item}`));
  if (!tense) return REUSABLE_VERB;
  return id.slice(0, -(tense.length + 1)) || REUSABLE_VERB;
}
