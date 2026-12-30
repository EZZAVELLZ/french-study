import { conjugationFor, withSubject } from "./conjugations";
import { englishSentence, type StudyTense } from "./verb-practice";
import {
  compoundPhrase,
  conditionalForms,
  conditionnelPasseAuxiliary,
  futurAnterieurAuxiliary,
  imperativeForms,
  passeSimpleForms,
  plusQueParfaitAuxiliary,
  subjunctiveForms,
} from "./verb-tenses";

export type Skill = "recognition" | "meaning" | "conjugation" | "construction" | "listening";

export type BuilderTense =
  | "present"
  | "participle"
  | "passe-compose"
  | "futur-proche"
  | "imperatif"
  | "imparfait"
  | "futur-simple"
  | "conditionnel"
  | "si-clauses"
  | "plus-que-parfait"
  | "subjonctif"
  | "futur-anterieur"
  | "conditionnel-passe"
  | "passe-simple";

export type LessonStep = {
  id: string;
  kind: "show" | "choice" | "type" | "listen";
  prompt: string;
  french?: string;
  english?: string;
  answer?: string;
  choices?: string[];
  skill?: Skill;
  tense?: BuilderTense;
  hint?: string;
  explain: string;
  simpler: string;
  retryVerb?: string;
};

export type BuilderLesson = {
  id: string;
  stage: number;
  title: string;
  tense: BuilderTense;
  blurb: string;
  steps: LessonStep[];
  assessment: LessonStep[];
};

export const BUILDER_TENSES: { id: BuilderTense; label: string }[] = [
  { id: "present", label: "Présent" },
  { id: "participle", label: "Past participle" },
  { id: "passe-compose", label: "Passé composé" },
  { id: "futur-proche", label: "Futur proche" },
  { id: "imperatif", label: "Impératif" },
  { id: "imparfait", label: "Imparfait" },
  { id: "futur-simple", label: "Futur simple" },
  { id: "conditionnel", label: "Conditionnel" },
  { id: "si-clauses", label: "Si clauses" },
  { id: "plus-que-parfait", label: "Plus-que-parfait" },
  { id: "subjonctif", label: "Subjonctif" },
  { id: "futur-anterieur", label: "Futur antérieur" },
  { id: "conditionnel-passe", label: "Conditionnel passé" },
  { id: "passe-simple", label: "Passé simple" },
];

export const SKILLS: { id: Skill; label: string }[] = [
  { id: "recognition", label: "Tense recognition" },
  { id: "meaning", label: "Meaning" },
  { id: "conjugation", label: "Conjugation" },
  { id: "construction", label: "Sentence construction" },
  { id: "listening", label: "Listening" },
];

const SUBJECTS = ["je", "tu", "il", "nous", "vous", "ils"] as const;

function verb(infinitive: string) {
  const found = conjugationFor(infinitive);
  if (!found) throw new Error(`Missing verb ${infinitive}`);
  return found;
}

function studyTense(tense: BuilderTense): StudyTense {
  if (tense === "futur-simple") return "future";
  if (tense === "si-clauses") return "imparfait";
  if (tense === "participle") return "participle";
  return tense;
}

export function frenchForm(infinitive: string, tense: BuilderTense, subject = "je"): string {
  const item = verb(infinitive);
  const normalized = subject === "elle" || subject === "on" ? "il" : subject === "elles" ? "ils" : subject;
  const index = Math.max(0, SUBJECTS.indexOf(normalized as (typeof SUBJECTS)[number]));
  if (tense === "participle") return item.participle;
  if (tense === "present") return withSubject(subject, item.present[index]);
  if (tense === "imparfait") return withSubject(subject, item.imperfect[index]);
  if (tense === "futur-simple") return withSubject(subject, item.future?.[index] ?? infinitive);
  if (tense === "futur-proche") {
    const aller = ["vais", "vas", "va", "allons", "allez", "vont"][index];
    return `${withSubject(subject, aller)} ${infinitive}`;
  }
  if (tense === "conditionnel") return withSubject(subject, conditionalForms(item)[index]);
  if (tense === "subjonctif") {
    const value = subjunctiveForms(item)[index];
    const spoken = withSubject(subject, value);
    if (spoken.startsWith("j'") || /^[aeiouàâäéèêëîïôùûüh]/i.test(spoken)) return `qu'${spoken}`;
    return `que ${spoken}`;
  }
  if (tense === "imperatif") {
    const forms = imperativeForms(item);
    if (subject === "nous") return forms.nous;
    if (subject === "vous") return forms.vous;
    return forms.tu;
  }
  if (tense === "passe-simple") return withSubject(subject, passeSimpleForms(item)[index]);
  const participle = item.agreement?.m ?? item.participle;
  if (tense === "passe-compose") {
    const aux = item.auxiliary === "être" ? ["suis", "es", "est", "sommes", "êtes", "sont"][index] : ["ai", "as", "a", "avons", "avez", "ont"][index];
    return compoundPhrase(subject, aux, participle);
  }
  if (tense === "plus-que-parfait") return compoundPhrase(subject, plusQueParfaitAuxiliary(item)[index], participle);
  if (tense === "futur-anterieur") return compoundPhrase(subject, futurAnterieurAuxiliary(item)[index], participle);
  if (tense === "conditionnel-passe") return compoundPhrase(subject, conditionnelPasseAuxiliary(item)[index], participle);
  if (tense === "si-clauses") return `si ${withSubject(subject, item.imperfect[index])}`;
  return infinitive;
}

export function englishForm(infinitive: string, tense: BuilderTense, subject = "je"): string {
  if (tense === "si-clauses") return `if ${englishSentence(infinitive, "imparfait", subject)}`;
  return englishSentence(infinitive, studyTense(tense), subject);
}

function show(id: string, french: string, english: string, explain: string): LessonStep {
  return {
    id,
    kind: "show",
    prompt: "Read this sentence.",
    french,
    english,
    explain,
    simpler: french,
  };
}

function ask(
  id: string,
  kind: LessonStep["kind"],
  skill: Skill,
  prompt: string,
  answer: string,
  explain: string,
  simpler: string,
  extra: Partial<LessonStep> = {},
): LessonStep {
  return { id, kind, skill, prompt, answer, explain, simpler, ...extra };
}

function meaningChoices(infinitive: string, tense: BuilderTense, subject = "je"): string[] {
  const correct = englishForm(infinitive, tense, subject);
  const others = (["present", "passe-compose", "imparfait", "futur-simple", "conditionnel", "plus-que-parfait"] as BuilderTense[])
    .filter((item) => item !== tense)
    .map((item) => englishForm(infinitive, item, subject))
    .filter((item) => item !== correct);
  return [correct, ...others.slice(0, 3)];
}

function lesson(
  id: string,
  stage: number,
  title: string,
  tense: BuilderTense,
  blurb: string,
  steps: LessonStep[],
  assessment: LessonStep[],
): BuilderLesson {
  return { id, stage, title, tense, blurb, steps, assessment };
}

const parlerPresent = frenchForm("parler", "present");
const parlerPasse = frenchForm("parler", "passe-compose");

export const BUILDER_LESSONS: BuilderLesson[] = [
  lesson("stage-1-present", 1, "What is happening now", "present", "Start from a sentence you can already say.", [
    show("p1", parlerPresent, englishForm("parler", "present"), "Je parle means I speak, or I am speaking."),
    ask("p2", "choice", "meaning", "The verb changed. What does Je mange mean?", englishForm("manger", "present"), "Manger means to eat, so Je mange means I eat.", "Je mange. I eat.", {
      french: frenchForm("manger", "present"),
      choices: meaningChoices("manger", "present"),
      hint: "Manger is to eat.",
    }),
    ask("p3", "type", "construction", "How do you say I eat?", frenchForm("manger", "present"), "Je plus the present form mange.", "Je mange.", {
      hint: "Start with Je.",
      retryVerb: "parler",
    }),
    ask("p4", "type", "conjugation", "Change Je parle so that tu is the subject.", frenchForm("parler", "present", "tu"), "Tu takes parles.", "Tu parles.", {
      hint: "The tu ending for this verb is -es.",
    }),
    ask("p5", "listen", "listening", "Listen, then choose the meaning.", englishForm("parler", "present", "nous"), "Nous parlons means we speak.", "Nous parlons. We speak.", {
      french: frenchForm("parler", "present", "nous"),
      choices: [englishForm("parler", "present", "nous"), englishForm("parler", "present", "je"), englishForm("manger", "present", "nous"), englishForm("parler", "present", "ils")],
    }),
  ], [
    ask("pa1", "choice", "recognition", "Which sentence is happening now?", frenchForm("parler", "present"), "Je parle is the present.", "Je parle.", {
      choices: [frenchForm("parler", "present"), frenchForm("parler", "passe-compose"), frenchForm("parler", "futur-proche")],
    }),
    ask("pa2", "choice", "meaning", "What does Tu manges mean?", englishForm("manger", "present", "tu"), "Tu manges means you eat.", "Tu manges. You eat.", {
      choices: meaningChoices("manger", "present", "tu"),
    }),
    ask("pa3", "type", "conjugation", "Write the nous form of parler.", frenchForm("parler", "present", "nous"), "Nous parlons.", "Nous parlons."),
    ask("pa4", "type", "construction", "Say I speak in French.", frenchForm("parler", "present"), "Je parle.", "Je parle."),
    ask("pa5", "listen", "listening", "Listen and choose the meaning.", englishForm("manger", "present"), "Je mange means I eat.", "Je mange.", {
      french: frenchForm("manger", "present"),
      choices: meaningChoices("manger", "present"),
    }),
  ]),
  lesson("stage-1-participle", 1, "The past form of the verb", "participle", "The past participle is the form used after avoir or être.", [
    show("pp1", "parlé", englishForm("parler", "participle"), "Parlé is the past participle of parler. It has no subject in front of it."),
    ask("pp2", "type", "conjugation", "What is the past participle of manger?", verb("manger").participle, "Drop -er and add -é: mangé.", "Parler becomes parlé. Manger becomes mangé.", {
      hint: "Regular -er verbs end in -é.",
    }),
    ask("pp3", "choice", "recognition", "Which word is a past participle?", "fini", "Fini is the past participle of finir.", "Fini.", {
      choices: ["fini", "finis", "finir"],
    }),
    ask("pp4", "type", "construction", "Write the past participle of vendre.", verb("vendre").participle, "Regular -re verbs often end in -u: vendu.", "Vendu."),
  ], [
    ask("ppa1", "type", "conjugation", "Past participle of parler.", "parlé", "Parlé.", "Parlé."),
    ask("ppa2", "type", "conjugation", "Past participle of finir.", "fini", "Fini.", "Fini."),
    ask("ppa3", "type", "conjugation", "Past participle of vendre.", "vendu", "Vendu.", "Vendu."),
    ask("ppa4", "choice", "recognition", "Which one is the past participle?", "mangé", "Mangé is the past form.", "Mangé.", { choices: ["mange", "mangé", "manger"] }),
    ask("ppa5", "choice", "meaning", "What does mangé mean?", englishForm("manger", "participle"), "Mangé means eaten.", "Mangé. Eaten.", {
      choices: [englishForm("manger", "participle"), "eating", "to eat", "I eat"],
    }),
  ]),
  lesson("stage-1-passe", 1, "A finished past action", "passe-compose", "Put avoir or être in front of the past participle.", [
    show("pc1", parlerPresent, englishForm("parler", "present"), "Je parle is happening now."),
    show("pc2", parlerPasse, englishForm("parler", "passe-compose"), "Change one part: ai and parlé. J'ai parlé means I spoke."),
    ask("pc3", "type", "construction", "How do you say I ate?", frenchForm("manger", "passe-compose"), "Same pattern as J'ai parlé: J'ai mangé.", "J'ai parlé. J'ai mangé.", {
      hint: "Use ai and the past participle mangé.",
      retryVerb: "parler",
    }),
    show("pc4", frenchForm("manger", "plus-que-parfait"), englishForm("manger", "plus-que-parfait"), "J'avais mangé uses the same participle. Only the helper verb changed. You will practise that later."),
    ask("pc5", "choice", "meaning", "What does J'ai mangé mean?", englishForm("manger", "passe-compose"), "J'ai mangé means I ate.", "J'ai mangé. I ate.", {
      choices: meaningChoices("manger", "passe-compose"),
    }),
    ask("pc6", "type", "conjugation", "Say we spoke.", frenchForm("parler", "passe-compose", "nous"), "Nous avons parlé. The participle stays parlé.", "Nous avons parlé."),
    show("pc7", frenchForm("aller", "passe-compose"), englishForm("aller", "passe-compose"), "Aller uses être: Je suis allé. A woman writes Je suis allée."),
  ], [
    ask("pca1", "choice", "recognition", "Which sentence is a finished past action?", frenchForm("manger", "passe-compose"), "J'ai mangé.", "J'ai mangé.", {
      choices: [frenchForm("manger", "present"), frenchForm("manger", "passe-compose"), frenchForm("manger", "futur-proche")],
    }),
    ask("pca2", "choice", "meaning", "What does Tu as parlé mean?", englishForm("parler", "passe-compose", "tu"), "You spoke.", "Tu as parlé.", { choices: meaningChoices("parler", "passe-compose", "tu") }),
    ask("pca3", "type", "conjugation", "Write J'___ mangé.", "ai", "J'ai mangé.", "J'ai mangé."),
    ask("pca4", "type", "construction", "Say I spoke.", frenchForm("parler", "passe-compose"), "J'ai parlé.", "J'ai parlé."),
    ask("pca5", "listen", "listening", "Listen and choose the meaning.", englishForm("manger", "passe-compose"), "I ate.", "J'ai mangé.", {
      french: frenchForm("manger", "passe-compose"),
      choices: meaningChoices("manger", "passe-compose"),
    }),
  ]),
  lesson("stage-1-proche", 1, "Going to do something", "futur-proche", "Futur proche is aller plus the infinitive.", [
    show("fp1", frenchForm("manger", "present"), englishForm("manger", "present"), "Je mange is now."),
    show("fp2", frenchForm("manger", "futur-proche"), englishForm("manger", "futur-proche"), "Je vais manger means I am going to eat. Aller plus the infinitive."),
    ask("fp3", "type", "construction", "How do you say I am going to speak?", frenchForm("parler", "futur-proche"), "Je vais parler.", "Je vais manger. Je vais parler.", { retryVerb: "manger" }),
    ask("fp4", "choice", "meaning", "What does Nous allons manger mean?", englishForm("manger", "futur-proche", "nous"), "We are going to eat.", "Nous allons manger.", {
      choices: [englishForm("manger", "futur-proche", "nous"), englishForm("manger", "present", "nous"), englishForm("manger", "passe-compose", "nous"), englishForm("manger", "futur-simple", "nous")],
    }),
  ], [
    ask("fpa1", "choice", "recognition", "Which sentence means going to?", frenchForm("parler", "futur-proche"), "Je vais parler.", "Je vais parler.", {
      choices: [frenchForm("parler", "present"), frenchForm("parler", "futur-proche"), frenchForm("parler", "futur-simple")],
    }),
    ask("fpa2", "type", "construction", "Say I am going to eat.", frenchForm("manger", "futur-proche"), "Je vais manger.", "Je vais manger."),
    ask("fpa3", "type", "conjugation", "Write the tu form: tu ___ parler.", "vas", "Tu vas parler.", "Tu vas parler."),
    ask("fpa4", "choice", "meaning", "What does Je vais parler mean?", englishForm("parler", "futur-proche"), "I am going to speak.", "Je vais parler.", {
      choices: [englishForm("parler", "futur-proche"), englishForm("parler", "present"), englishForm("parler", "futur-simple"), englishForm("parler", "passe-compose")],
    }),
    ask("fpa5", "listen", "listening", "Listen and choose the meaning.", englishForm("manger", "futur-proche"), "I am going to eat.", "Je vais manger.", {
      french: frenchForm("manger", "futur-proche"),
      choices: [englishForm("manger", "futur-proche"), englishForm("manger", "present"), englishForm("manger", "passe-compose"), englishForm("manger", "futur-simple")],
    }),
  ]),
  lesson("stage-1-imperatif", 1, "Telling someone to do something", "imperatif", "The command forms are tu, nous, and vous. There is no je form.", [
    show("im1", frenchForm("parler", "imperatif", "tu"), englishForm("parler", "imperatif", "tu"), "Parle means speak, as a command to one person."),
    ask("im2", "type", "conjugation", "Tell one person to eat.", frenchForm("manger", "imperatif", "tu"), "Mange.", "Parle. Mange."),
    ask("im3", "type", "conjugation", "Suggest that we speak.", frenchForm("parler", "imperatif", "nous"), "Parlons means let's speak.", "Parlons."),
    ask("im4", "choice", "meaning", "What does Parlez mean?", englishForm("parler", "imperatif", "vous"), "Speak, to more than one person or politely.", "Parlez.", {
      choices: [englishForm("parler", "imperatif", "vous"), "I speak", "we speak", "they speak"],
    }),
  ], [
    ask("ima1", "type", "conjugation", "Command form of parler for tu.", "parle", "Parle.", "Parle."),
    ask("ima2", "type", "conjugation", "Command form of manger for nous.", frenchForm("manger", "imperatif", "nous"), "Mangeons.", "Mangeons."),
    ask("ima3", "type", "conjugation", "Command form of parler for vous.", "parlez", "Parlez.", "Parlez."),
    ask("ima4", "choice", "recognition", "Which one is a command?", "écoute", "Écoute tells someone to listen.", "Écoute.", { choices: ["écoute", "j'écoute", "écouter"] }),
    ask("ima5", "choice", "meaning", "What does Mange mean here?", "eat", "Mange is a command: eat.", "Mange. Eat.", { choices: ["eat", "I eat", "eaten", "to eat"] }),
  ]),
  lesson("stage-2-imparfait", 2, "What used to happen", "imparfait", "Imparfait describes what used to happen or what was happening.", [
    show("ip1", frenchForm("manger", "present"), englishForm("manger", "present"), "Je mange is now."),
    show("ip2", frenchForm("manger", "passe-compose"), englishForm("manger", "passe-compose"), "J'ai mangé is a finished action."),
    show("ip3", frenchForm("manger", "imparfait"), englishForm("manger", "imparfait"), "Je mangeais means I was eating, or I used to eat."),
    ask("ip4", "choice", "meaning", "What does Je parlais mean?", englishForm("parler", "imparfait"), "I was speaking, or I used to speak.", "Je parlais.", { choices: meaningChoices("parler", "imparfait") }),
    ask("ip5", "type", "conjugation", "Write the nous ending for parler in this past.", frenchForm("parler", "imparfait", "nous"), "Nous parlions. The ending is -ions.", "Nous parlions.", { hint: "Nous takes -ions." }),
    show("ip6", `${frenchForm("parler", "imparfait")} / ${frenchForm("parler", "conditionnel")}`, "same endings, different stems later", "Imparfait and conditionnel share endings such as -ais and -ait. The stems are different."),
  ], [
    ask("ipa1", "choice", "recognition", "Which sentence means used to or was doing?", frenchForm("parler", "imparfait"), "Je parlais.", "Je parlais.", {
      choices: [frenchForm("parler", "present"), frenchForm("parler", "imparfait"), frenchForm("parler", "passe-compose")],
    }),
    ask("ipa2", "choice", "meaning", "What does Je mangeais mean?", englishForm("manger", "imparfait"), "I was eating.", "Je mangeais.", { choices: meaningChoices("manger", "imparfait") }),
    ask("ipa3", "type", "conjugation", "Nous form of parler.", frenchForm("parler", "imparfait", "nous"), "Nous parlions.", "Nous parlions."),
    ask("ipa4", "type", "construction", "Say I was eating.", frenchForm("manger", "imparfait"), "Je mangeais.", "Je mangeais."),
    ask("ipa5", "listen", "listening", "Listen and choose the meaning.", englishForm("parler", "imparfait"), "I was speaking.", "Je parlais.", {
      french: frenchForm("parler", "imparfait"),
      choices: meaningChoices("parler", "imparfait"),
    }),
  ]),
  lesson("stage-2-contrast", 2, "Finished action or background", "imparfait", "Passé composé tells what happened. Imparfait sets the scene.", [
    show("ct1", "Je mangeais quand tu as appelé.", "I was eating when you called.", "Mangeais is the background. As appelé is the finished event."),
    ask("ct2", "choice", "meaning", "Which sentence is the finished event?", "Tu as appelé.", "Tu as appelé is the completed call.", "Tu as appelé.", {
      choices: ["Tu as appelé.", "Je mangeais.", "Je mange."],
    }),
    ask("ct3", "choice", "recognition", "Je parlais is which kind of past?", "background", "Je parlais describes what was going on.", "Je parlais. Background.", {
      choices: ["background", "finished event", "future"],
    }),
    ask("ct4", "type", "construction", "Say I ate, as a finished action.", frenchForm("manger", "passe-compose"), "J'ai mangé.", "J'ai mangé."),
  ], [
    ask("cta1", "choice", "recognition", "Which sentence is the background?", frenchForm("manger", "imparfait"), "Je mangeais.", "Je mangeais.", {
      choices: [frenchForm("manger", "imparfait"), frenchForm("manger", "passe-compose"), frenchForm("manger", "present")],
    }),
    ask("cta2", "choice", "meaning", "What does J'ai mangé mean?", englishForm("manger", "passe-compose"), "I ate.", "J'ai mangé.", { choices: meaningChoices("manger", "passe-compose") }),
    ask("cta3", "choice", "meaning", "What does Je mangeais mean?", englishForm("manger", "imparfait"), "I was eating.", "Je mangeais.", { choices: meaningChoices("manger", "imparfait") }),
    ask("cta4", "type", "construction", "Say I was speaking.", frenchForm("parler", "imparfait"), "Je parlais.", "Je parlais."),
    ask("cta5", "listen", "listening", "Listen and choose the meaning.", englishForm("manger", "passe-compose"), "I ate.", "J'ai mangé.", {
      french: frenchForm("manger", "passe-compose"),
      choices: meaningChoices("manger", "passe-compose"),
    }),
  ]),
  lesson("stage-2-futur", 2, "What will happen", "futur-simple", "Futur simple means will. It is not the same as going to.", [
    show("fs1", frenchForm("manger", "futur-proche"), englishForm("manger", "futur-proche"), "Je vais manger is going to eat."),
    show("fs2", frenchForm("manger", "futur-simple"), englishForm("manger", "futur-simple"), "Je mangerai means I will eat."),
    ask("fs3", "choice", "meaning", "What does Je parlerai mean?", englishForm("parler", "futur-simple"), "I will speak.", "Je parlerai.", {
      choices: [englishForm("parler", "futur-simple"), englishForm("parler", "futur-proche"), englishForm("parler", "present"), englishForm("parler", "conditionnel")],
    }),
    ask("fs4", "type", "conjugation", "Write the je form of manger.", frenchForm("manger", "futur-simple"), "Je mangerai. The ending is -ai.", "Je mangerai."),
    show("fs5", frenchForm("avoir", "futur-simple"), englishForm("avoir", "futur-simple"), "Irregular verbs often use the same stem in the futur simple and the conditionnel: j'aurai, j'aurais."),
  ], [
    ask("fsa1", "choice", "recognition", "Which sentence means I will speak?", frenchForm("parler", "futur-simple"), "Je parlerai.", "Je parlerai.", {
      choices: [frenchForm("parler", "futur-simple"), frenchForm("parler", "futur-proche"), frenchForm("parler", "present")],
    }),
    ask("fsa2", "choice", "meaning", "What does Je mangerai mean?", englishForm("manger", "futur-simple"), "I will eat.", "Je mangerai.", {
      choices: [englishForm("manger", "futur-simple"), englishForm("manger", "futur-proche"), englishForm("manger", "present"), englishForm("manger", "conditionnel")],
    }),
    ask("fsa3", "type", "conjugation", "Nous form of parler.", frenchForm("parler", "futur-simple", "nous"), "Nous parlerons.", "Nous parlerons."),
    ask("fsa4", "type", "construction", "Say I will eat.", frenchForm("manger", "futur-simple"), "Je mangerai.", "Je mangerai."),
    ask("fsa5", "listen", "listening", "Listen and choose the meaning.", englishForm("parler", "futur-simple"), "I will speak.", "Je parlerai.", {
      french: frenchForm("parler", "futur-simple"),
      choices: [englishForm("parler", "futur-simple"), englishForm("parler", "present"), englishForm("parler", "conditionnel"), englishForm("parler", "futur-proche")],
    }),
  ]),
  lesson("stage-3-conditionnel", 3, "What would happen", "conditionnel", "Conditionnel means would. It shares endings with the imparfait.", [
    show("co1", frenchForm("manger", "imparfait"), englishForm("manger", "imparfait"), "Je mangeais uses the stem mange-."),
    show("co2", frenchForm("manger", "conditionnel"), englishForm("manger", "conditionnel"), "Je mangerais means I would eat. Same ending -ais, different stem manger-."),
    ask("co3", "choice", "meaning", "What does Je parlerais mean?", englishForm("parler", "conditionnel"), "I would speak.", "Je parlerais.", { choices: meaningChoices("parler", "conditionnel") }),
    ask("co4", "type", "construction", "Say I would eat.", frenchForm("manger", "conditionnel"), "Je mangerais.", "Je mangerais."),
    show("co5", frenchForm("avoir", "conditionnel"), englishForm("avoir", "conditionnel"), "J'aurais uses the same stem as j'aurai."),
  ], [
    ask("coa1", "choice", "recognition", "Which sentence means I would speak?", frenchForm("parler", "conditionnel"), "Je parlerais.", "Je parlerais.", {
      choices: [frenchForm("parler", "conditionnel"), frenchForm("parler", "imparfait"), frenchForm("parler", "futur-simple")],
    }),
    ask("coa2", "choice", "meaning", "What does Je mangerais mean?", englishForm("manger", "conditionnel"), "I would eat.", "Je mangerais.", { choices: meaningChoices("manger", "conditionnel") }),
    ask("coa3", "type", "conjugation", "Nous form of parler.", frenchForm("parler", "conditionnel", "nous"), "Nous parlerions.", "Nous parlerions."),
    ask("coa4", "type", "construction", "Say I would speak.", frenchForm("parler", "conditionnel"), "Je parlerais.", "Je parlerais."),
    ask("coa5", "listen", "listening", "Listen and choose the meaning.", englishForm("manger", "conditionnel"), "I would eat.", "Je mangerais.", {
      french: frenchForm("manger", "conditionnel"),
      choices: meaningChoices("manger", "conditionnel"),
    }),
  ]),
  lesson("stage-3-si", 3, "If this happened", "si-clauses", "After si for an unreal present, French uses the imparfait, then the conditionnel.", [
    show("si1", "Si j'avais le temps, je mangerais.", "If I had the time, I would eat.", "Si is followed by the imparfait. The result uses the conditionnel."),
    ask("si2", "choice", "meaning", "What does Si j'avais le temps mean?", "If I had the time", "Si j'avais means if I had.", "Si j'avais le temps.", {
      choices: ["If I had the time", "If I have the time", "I had the time", "I will have the time"],
    }),
    ask("si3", "type", "construction", "Complete: Si je ___ le temps. Use avoir.", "avais", "Si j'avais le temps.", "Si j'avais."),
    ask("si4", "choice", "recognition", "Which form follows si in this pattern?", frenchForm("avoir", "imparfait"), "J'avais.", "J'avais.", {
      choices: [frenchForm("avoir", "imparfait"), frenchForm("avoir", "conditionnel"), frenchForm("avoir", "futur-simple")],
    }),
  ], [
    ask("sia1", "choice", "meaning", "Si tu parlais means?", "If you spoke", "Si tu parlais means if you spoke.", "Si tu parlais.", {
      choices: ["If you spoke", "You will speak", "You spoke", "You would speak"],
    }),
    ask("sia2", "type", "conjugation", "Imparfait of avoir with je.", frenchForm("avoir", "imparfait"), "J'avais.", "J'avais."),
    ask("sia3", "choice", "recognition", "In Si j'avais le temps, je mangerais, which verb is the result?", "mangerais", "Mangerais is the conditionnel result.", "Je mangerais.", {
      choices: ["mangerais", "avais", "mange"],
    }),
    ask("sia4", "type", "construction", "Say I would eat.", frenchForm("manger", "conditionnel"), "Je mangerais.", "Je mangerais."),
    ask("sia5", "listen", "listening", "Listen and choose the meaning.", "If I had the time", "Si j'avais le temps.", "Si j'avais le temps.", {
      french: "Si j'avais le temps",
      choices: ["If I had the time", "I have the time", "I will have the time", "I would have the time"],
    }),
  ]),
  lesson("stage-3-plus", 3, "What had already happened", "plus-que-parfait", "Plus-que-parfait is the earlier past: I had eaten.", [
    show("pq1", frenchForm("manger", "passe-compose"), englishForm("manger", "passe-compose"), "J'ai mangé means I ate."),
    show("pq2", frenchForm("manger", "plus-que-parfait"), englishForm("manger", "plus-que-parfait"), "J'avais mangé means I had eaten. The participle is still mangé."),
    ask("pq3", "choice", "meaning", "What does J'avais parlé mean?", englishForm("parler", "plus-que-parfait"), "I had spoken.", "J'avais parlé.", {
      choices: [englishForm("parler", "plus-que-parfait"), englishForm("parler", "passe-compose"), englishForm("parler", "imparfait"), englishForm("parler", "present")],
    }),
    ask("pq4", "type", "construction", "Say I had eaten.", frenchForm("manger", "plus-que-parfait"), "J'avais mangé.", "J'avais mangé."),
  ], [
    ask("pqa1", "choice", "recognition", "Which sentence means I had eaten?", frenchForm("manger", "plus-que-parfait"), "J'avais mangé.", "J'avais mangé.", {
      choices: [frenchForm("manger", "plus-que-parfait"), frenchForm("manger", "passe-compose"), frenchForm("manger", "imparfait")],
    }),
    ask("pqa2", "choice", "meaning", "What does J'avais mangé mean?", englishForm("manger", "plus-que-parfait"), "I had eaten.", "J'avais mangé.", {
      choices: [englishForm("manger", "plus-que-parfait"), englishForm("manger", "passe-compose"), englishForm("manger", "imparfait"), englishForm("manger", "present")],
    }),
    ask("pqa3", "type", "conjugation", "Helper verb in J'___ mangé for had eaten.", "avais", "J'avais mangé.", "J'avais mangé."),
    ask("pqa4", "type", "construction", "Say I had spoken.", frenchForm("parler", "plus-que-parfait"), "J'avais parlé.", "J'avais parlé."),
    ask("pqa5", "listen", "listening", "Listen and choose the meaning.", englishForm("manger", "plus-que-parfait"), "I had eaten.", "J'avais mangé.", {
      french: frenchForm("manger", "plus-que-parfait"),
      choices: [englishForm("manger", "plus-que-parfait"), englishForm("manger", "passe-compose"), englishForm("manger", "present"), englishForm("manger", "imparfait")],
    }),
  ]),
  lesson("stage-4-subjonctif", 4, "After a wish or a need", "subjonctif", "Use this form after expressions such as il faut que.", [
    show("sj1", "Il faut que je parle.", "I need to speak.", "After il faut que, parler becomes parle."),
    ask("sj2", "type", "conjugation", "Complete: Il faut que je ___. Use manger.", "mange", "Il faut que je mange.", "Il faut que je parle."),
    ask("sj3", "choice", "meaning", "What does Il faut que tu finisses mean?", "You need to finish", "Il faut que means it is necessary that.", "Il faut que tu finisses.", {
      choices: ["You need to finish", "You finished", "You will finish", "You are finishing"],
    }),
    show("sj4", frenchForm("être", "subjonctif"), englishForm("être", "subjonctif"), "Être is irregular: que je sois."),
  ], [
    ask("sja1", "choice", "recognition", "Which sentence follows il faut que?", "Il faut que je parle.", "Il faut que je parle.", "Il faut que je parle.", {
      choices: ["Il faut que je parle.", "Je parle.", "Je parlerai."],
    }),
    ask("sja2", "type", "conjugation", "Il faut que nous ___ . Use parler.", "parlions", "Il faut que nous parlions.", "Nous parlions."),
    ask("sja3", "type", "construction", "Say I need to eat, starting with Il faut que.", "Il faut que je mange.", "Il faut que je mange.", "Il faut que je mange."),
    ask("sja4", "choice", "meaning", "Il faut que je mange means?", "I need to eat", "I need to eat.", "Il faut que je mange.", {
      choices: ["I need to eat", "I ate", "I will eat", "I am eating"],
    }),
    ask("sja5", "listen", "listening", "Listen and choose the meaning.", "I need to speak", "Il faut que je parle.", "Il faut que je parle.", {
      french: "Il faut que je parle",
      choices: ["I need to speak", "I speak", "I will speak", "I spoke"],
    }),
  ]),
  lesson("stage-4-anterieur", 4, "What will already be done", "futur-anterieur", "Futur antérieur means will have. The participle stays the same.", [
    show("fa1", frenchForm("manger", "futur-simple"), englishForm("manger", "futur-simple"), "Je mangerai means I will eat."),
    show("fa2", frenchForm("manger", "futur-anterieur"), englishForm("manger", "futur-anterieur"), "J'aurai mangé means I will have eaten."),
    ask("fa3", "choice", "meaning", "What does J'aurai parlé mean?", englishForm("parler", "futur-anterieur"), "I will have spoken.", "J'aurai parlé.", {
      choices: [englishForm("parler", "futur-anterieur"), englishForm("parler", "futur-simple"), englishForm("parler", "passe-compose"), englishForm("parler", "plus-que-parfait")],
    }),
    ask("fa4", "type", "construction", "Say I will have eaten.", frenchForm("manger", "futur-anterieur"), "J'aurai mangé.", "J'aurai mangé."),
  ], [
    ask("faa1", "choice", "recognition", "Which sentence means I will have eaten?", frenchForm("manger", "futur-anterieur"), "J'aurai mangé.", "J'aurai mangé.", {
      choices: [frenchForm("manger", "futur-anterieur"), frenchForm("manger", "futur-simple"), frenchForm("manger", "passe-compose")],
    }),
    ask("faa2", "choice", "meaning", "What does J'aurai mangé mean?", englishForm("manger", "futur-anterieur"), "I will have eaten.", "J'aurai mangé.", {
      choices: [englishForm("manger", "futur-anterieur"), englishForm("manger", "futur-simple"), englishForm("manger", "passe-compose"), englishForm("manger", "conditionnel-passe")],
    }),
    ask("faa3", "type", "conjugation", "Helper in J'___ mangé for will have eaten.", "aurai", "J'aurai mangé.", "J'aurai mangé."),
    ask("faa4", "type", "construction", "Say I will have spoken.", frenchForm("parler", "futur-anterieur"), "J'aurai parlé.", "J'aurai parlé."),
    ask("faa5", "listen", "listening", "Listen and choose the meaning.", englishForm("manger", "futur-anterieur"), "I will have eaten.", "J'aurai mangé.", {
      french: frenchForm("manger", "futur-anterieur"),
      choices: [englishForm("manger", "futur-anterieur"), englishForm("manger", "futur-simple"), englishForm("manger", "passe-compose"), englishForm("manger", "present")],
    }),
  ]),
  lesson("stage-4-passe-cond", 4, "What would have happened", "conditionnel-passe", "Conditionnel passé means would have. Same participle, different helper.", [
    show("cp1", frenchForm("manger", "conditionnel"), englishForm("manger", "conditionnel"), "Je mangerais means I would eat."),
    show("cp2", frenchForm("manger", "conditionnel-passe"), englishForm("manger", "conditionnel-passe"), "J'aurais mangé means I would have eaten."),
    ask("cp3", "choice", "meaning", "What does J'aurais parlé mean?", englishForm("parler", "conditionnel-passe"), "I would have spoken.", "J'aurais parlé.", {
      choices: [englishForm("parler", "conditionnel-passe"), englishForm("parler", "conditionnel"), englishForm("parler", "plus-que-parfait"), englishForm("parler", "futur-anterieur")],
    }),
    ask("cp4", "type", "construction", "Say I would have eaten.", frenchForm("manger", "conditionnel-passe"), "J'aurais mangé.", "J'aurais mangé."),
  ], [
    ask("cpa1", "choice", "recognition", "Which sentence means I would have eaten?", frenchForm("manger", "conditionnel-passe"), "J'aurais mangé.", "J'aurais mangé.", {
      choices: [frenchForm("manger", "conditionnel-passe"), frenchForm("manger", "conditionnel"), frenchForm("manger", "plus-que-parfait")],
    }),
    ask("cpa2", "choice", "meaning", "What does J'aurais mangé mean?", englishForm("manger", "conditionnel-passe"), "I would have eaten.", "J'aurais mangé.", {
      choices: [englishForm("manger", "conditionnel-passe"), englishForm("manger", "conditionnel"), englishForm("manger", "plus-que-parfait"), englishForm("manger", "passe-compose")],
    }),
    ask("cpa3", "type", "conjugation", "Helper in J'___ mangé for would have eaten.", "aurais", "J'aurais mangé.", "J'aurais mangé."),
    ask("cpa4", "type", "construction", "Say I would have spoken.", frenchForm("parler", "conditionnel-passe"), "J'aurais parlé.", "J'aurais parlé."),
    ask("cpa5", "listen", "listening", "Listen and choose the meaning.", englishForm("manger", "conditionnel-passe"), "I would have eaten.", "J'aurais mangé.", {
      french: frenchForm("manger", "conditionnel-passe"),
      choices: [englishForm("manger", "conditionnel-passe"), englishForm("manger", "conditionnel"), englishForm("manger", "passe-compose"), englishForm("manger", "present")],
    }),
  ]),
  lesson("stage-2-path", 2, "One verb, several times", "present", "Follow one verb through the forms you have met, changing one part at a time.", [
    show("path1", frenchForm("manger", "present"), englishForm("manger", "present"), "Je mange is happening now."),
    show("path2", frenchForm("manger", "passe-compose"), englishForm("manger", "passe-compose"), "J'ai mangé is a finished action. The new parts are ai and mangé."),
    show("path3", frenchForm("manger", "imparfait"), englishForm("manger", "imparfait"), "Je mangeais is what was happening."),
    show("path4", frenchForm("manger", "plus-que-parfait"), englishForm("manger", "plus-que-parfait"), "J'avais mangé means the eating had already happened. The participle is still mangé."),
    show("path5", frenchForm("manger", "futur-proche"), englishForm("manger", "futur-proche"), "Je vais manger means I am going to eat."),
    show("path6", frenchForm("manger", "futur-simple"), englishForm("manger", "futur-simple"), "Je mangerai means I will eat."),
    show("path7", frenchForm("manger", "conditionnel"), englishForm("manger", "conditionnel"), "Je mangerais means I would eat. The ending matches the imparfait, and the stem matches the future."),
    show("path8", frenchForm("manger", "futur-anterieur"), englishForm("manger", "futur-anterieur"), "J'aurai mangé means I will have eaten. You will practise this later. The participle is still mangé."),
    ask("path9", "choice", "meaning", "Je mangeais and Je mangerais look close. What does Je mangerais mean?", englishForm("manger", "conditionnel"), "Je mangerais means I would eat. Je mangeais means I was eating.", "Je mangerais. I would eat.", {
      french: frenchForm("manger", "conditionnel"),
      choices: [englishForm("manger", "conditionnel"), englishForm("manger", "imparfait"), englishForm("manger", "futur-simple"), englishForm("manger", "present")],
      hint: "The stem manger- belongs with the future and the conditional.",
    }),
    ask("path10", "type", "construction", "Change Je parle into the finished past.", frenchForm("parler", "passe-compose"), "J'ai parlé.", "J'ai parlé.", {
      retryVerb: "manger",
    }),
  ], [
    ask("patha1", "choice", "recognition", "Which sentence is happening now?", frenchForm("manger", "present"), "Je mange.", "Je mange.", {
      choices: [frenchForm("manger", "present"), frenchForm("manger", "imparfait"), frenchForm("manger", "futur-simple")],
    }),
    ask("patha2", "choice", "meaning", "What does J'ai mangé mean?", englishForm("manger", "passe-compose"), "I ate.", "J'ai mangé.", { tense: "passe-compose", choices: meaningChoices("manger", "passe-compose") }),
    ask("patha3", "choice", "meaning", "What does Je mangerai mean?", englishForm("manger", "futur-simple"), "I will eat.", "Je mangerai.", {
      tense: "futur-simple",
      choices: [englishForm("manger", "futur-simple"), englishForm("manger", "futur-proche"), englishForm("manger", "conditionnel"), englishForm("manger", "present")],
    }),
    ask("patha4", "type", "construction", "Say I would eat.", frenchForm("manger", "conditionnel"), "Je mangerais.", "Je mangerais.", { tense: "conditionnel" }),
    ask("patha5", "choice", "meaning", "What does J'avais mangé mean?", englishForm("manger", "plus-que-parfait"), "I had eaten.", "J'avais mangé.", {
      tense: "plus-que-parfait",
      choices: [englishForm("manger", "plus-que-parfait"), englishForm("manger", "passe-compose"), englishForm("manger", "imparfait"), englishForm("manger", "futur-anterieur")],
    }),
  ]),
  lesson("stage-5-simple", 5, "A past you meet in reading", "passe-simple", "Passé simple is mainly for recognition. You do not need to produce it yet.", [
    show("ps1", frenchForm("parler", "passe-simple"), englishForm("parler", "passe-simple"), "Je parlai can mean I spoke in a story. It looks close to je parlerai, but it is past."),
    ask("ps2", "choice", "recognition", "Je parla is which kind of sentence?", "past in a story", "Parla is passé simple.", "Il parla.", {
      french: frenchForm("parler", "passe-simple", "il"),
      choices: ["past in a story", "I will speak", "I am speaking", "going to speak"],
    }),
    ask("ps3", "choice", "meaning", "What does Il mangea mean?", englishForm("manger", "passe-simple", "il"), "He ate.", "Il mangea.", {
      choices: [englishForm("manger", "passe-simple", "il"), englishForm("manger", "futur-simple", "il"), englishForm("manger", "present", "il"), englishForm("manger", "imparfait", "il")],
    }),
    ask("ps4", "choice", "recognition", "Which one is the reading past?", frenchForm("être", "passe-simple", "il"), "Il fut.", "Il fut.", {
      choices: [frenchForm("être", "passe-simple", "il"), frenchForm("être", "present", "il"), frenchForm("être", "futur-simple", "il")],
    }),
  ], [
    ask("psa1", "choice", "recognition", "Il parla is?", "past", "Il parla is a past form used in stories.", "Il parla.", { choices: ["past", "future", "present"] }),
    ask("psa2", "choice", "meaning", "What does Elle mangea mean?", englishForm("manger", "passe-simple", "elle"), "She ate.", "Elle mangea.", {
      choices: [englishForm("manger", "passe-simple", "elle"), englishForm("manger", "present", "elle"), englishForm("manger", "futur-simple", "elle"), englishForm("manger", "imparfait", "elle")],
    }),
    ask("psa3", "choice", "recognition", "Which form is futur simple?", frenchForm("parler", "futur-simple", "il"), "Il parlera is future.", "Il parlera.", {
      choices: [frenchForm("parler", "passe-simple", "il"), frenchForm("parler", "futur-simple", "il"), frenchForm("parler", "present", "il")],
    }),
    ask("psa4", "choice", "meaning", "Il fut means?", englishForm("être", "passe-simple", "il"), "He was.", "Il fut.", {
      choices: [englishForm("être", "passe-simple", "il"), "he is", "he will be", "he would be"],
    }),
    ask("psa5", "listen", "listening", "Listen and choose the meaning.", englishForm("parler", "passe-simple", "il"), "He spoke.", "Il parla.", {
      french: frenchForm("parler", "passe-simple", "il"),
      choices: [englishForm("parler", "passe-simple", "il"), englishForm("parler", "futur-simple", "il"), englishForm("parler", "present", "il"), englishForm("parler", "imparfait", "il")],
    }),
  ]),
];

export function lessonById(id: string): BuilderLesson | undefined {
  return BUILDER_LESSONS.find((lesson) => lesson.id === id);
}

export type RecognitionQuestion = {
  id: string;
  french: string;
  answer: string;
  choices: string[];
};

const RECOGNITION_TENSES: { tense: BuilderTense; label: string }[] = [
  { tense: "present", label: "Présent" },
  { tense: "passe-compose", label: "Passé composé" },
  { tense: "imparfait", label: "Imparfait" },
  { tense: "futur-proche", label: "Futur proche" },
  { tense: "futur-simple", label: "Futur simple" },
  { tense: "conditionnel", label: "Conditionnel" },
  { tense: "plus-que-parfait", label: "Plus-que-parfait" },
  { tense: "futur-anterieur", label: "Futur antérieur" },
  { tense: "conditionnel-passe", label: "Conditionnel passé" },
  { tense: "passe-simple", label: "Passé simple" },
];

export function recognitionBank(): RecognitionQuestion[] {
  const verbs = ["parler", "manger", "finir"];
  const labels = RECOGNITION_TENSES.map((item) => item.label);
  const questions: RecognitionQuestion[] = [];
  for (const infinitive of verbs) {
    for (const item of RECOGNITION_TENSES) {
      const subject = item.tense === "passe-simple" ? "il" : "je";
      questions.push({
        id: `${infinitive}-${item.tense}`,
        french: frenchForm(infinitive, item.tense, subject),
        answer: item.label,
        choices: labels,
      });
    }
  }
  return questions;
}
