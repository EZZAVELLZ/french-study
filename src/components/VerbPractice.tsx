"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import {
  checkTypedAnswer,
  englishParticiple,
  englishSentence,
  isRegularVerb,
  PRACTICE_VERBS,
  randomPracticeVerb,
  regularStructureDeck,
  studySheet,
  testItemsForVerb,
  verbGroup,
  verbsInGroup,
  type CheckResult,
  type StudyRow,
  type StudyTense,
  type TestQuestion,
  type VerbCard,
} from "@/data/verb-practice";
import { conjugationFor, withSubject } from "@/data/conjugations";
import {
  conditionalForms,
  conditionnelPasseAuxiliary,
  imperativeForms,
  passeSimpleForms,
  subjunctiveForms,
} from "@/data/verb-tenses";

const TEST_QUESTIONS: { id: TestQuestion; label: string }[] = [
  { id: "present", label: "Present" },
  { id: "participle", label: "Past participle" },
  { id: "passe-compose", label: "Passé composé" },
  { id: "futur-proche", label: "Futur proche" },
  { id: "future", label: "Futur simple" },
];

const VERB_GROUPS = [
  { id: "irregular", label: "Irregular", group: "Irregular" },
  { id: "regular-er", label: "Regular -er", group: "Regular -er" },
  { id: "regular-ir", label: "Regular -ir", group: "Regular -ir" },
  { id: "regular-re", label: "Regular -re", group: "Regular -re" },
] as const;

type VerbsHistory = {
  verbsView: "verb" | "regular" | "rules";
  verb?: string;
  family?: RuleFamily;
};

type RuleFamily = "regular-er" | "regular-ir" | "regular-re";

type RulePart = { text: string; kind: "stem" | "ending" | "plain" };

type RuleRow = { subject: string; parts: RulePart[] };

const RULE_SUBJECTS = ["je", "tu", "il/elle/on", "nous", "vous", "ils/elles"] as const;
const RULE_AVOIR = ["ai", "as", "a", "avons", "avez", "ont"] as const;
const RULE_ALLER = ["vais", "vas", "va", "allons", "allez", "vont"] as const;

function rulePhrase(subject: string, rest: string): string {
  if (subject === "je" && /^[aeiouhâàéèêëîïôùû]/i.test(rest)) return `j'${rest}`;
  if (subject === "il/elle/on") return `il ${rest}`;
  if (subject === "ils/elles") return `ils ${rest}`;
  return `${subject} ${rest}`;
}

function splitRuleForm(subject: string, stem: string, ending: string): RuleRow {
  const form = `${stem}${ending}`;
  const phrase = rulePhrase(subject, form);
  const prefix = phrase.slice(0, phrase.length - form.length);
  return {
    subject,
    parts: [
      { text: prefix, kind: "plain" },
      { text: stem, kind: "stem" },
      { text: ending, kind: "ending" },
    ],
  };
}

function splitCompound(subject: string, helper: string, stem: string, ending: string): RuleRow {
  const rest = `${helper} ${stem}${ending}`;
  const phrase = rulePhrase(subject, rest);
  const prefix = phrase.slice(0, phrase.length - rest.length);
  return {
    subject,
    parts: [
      { text: prefix, kind: "plain" },
      { text: helper, kind: "ending" },
      { text: " ", kind: "plain" },
      { text: stem, kind: "stem" },
      { text: ending, kind: "ending" },
    ],
  };
}

function ruleRows(stem: string, endings: readonly string[]): RuleRow[] {
  return RULE_SUBJECTS.map((subject, index) => splitRuleForm(subject, stem, endings[index]));
}

const RULE_PAGES: Record<
  RuleFamily,
  {
    label: string;
    family: string;
    model: string;
    intro: string;
    spellingNote?: string;
    present: RuleRow[];
    participle: RuleRow[];
    passe: RuleRow[];
    proche: RuleRow[];
    simple: RuleRow[];
    imparfait: RuleRow[];
  }
> = {
  "regular-er": {
    label: "-er rules",
    family: "Regular -er",
    model: "parler",
    intro: "Model: parler. Drop -er to get the stem parl. The passé composé uses avoir. The past participle does not change with the pronoun.",
    spellingNote: "Spelling-change verbs such as manger and commencer still follow the -er family.",
    present: ruleRows("parl", ["e", "es", "e", "ons", "ez", "ent"]),
    participle: [{ subject: "past participle", parts: [{ text: "parl", kind: "stem" }, { text: "é", kind: "ending" }] }],
    passe: RULE_SUBJECTS.map((subject, index) => splitCompound(subject, RULE_AVOIR[index], "parl", "é")),
    proche: RULE_SUBJECTS.map((subject, index) => splitCompound(subject, RULE_ALLER[index], "parl", "er")),
    simple: ruleRows("parler", ["ai", "as", "a", "ons", "ez", "ont"]),
    imparfait: ruleRows("parl", ["ais", "ais", "ait", "ions", "iez", "aient"]),
  },
  "regular-ir": {
    label: "-ir rules",
    family: "Regular -ir",
    model: "finir",
    intro: "Model: finir. Drop -ir to get the stem fin. In the present plural and in the imparfait, the stem adds iss. The passé composé uses avoir. The past participle does not change with the pronoun.",
    present: ruleRows("fin", ["is", "is", "it", "issons", "issez", "issent"]),
    participle: [{ subject: "past participle", parts: [{ text: "fin", kind: "stem" }, { text: "i", kind: "ending" }] }],
    passe: RULE_SUBJECTS.map((subject, index) => splitCompound(subject, RULE_AVOIR[index], "fin", "i")),
    proche: RULE_SUBJECTS.map((subject, index) => splitCompound(subject, RULE_ALLER[index], "fin", "ir")),
    simple: ruleRows("finir", ["ai", "as", "a", "ons", "ez", "ont"]),
    imparfait: ruleRows("finiss", ["ais", "ais", "ait", "ions", "iez", "aient"]),
  },
  "regular-re": {
    label: "-re rules",
    family: "Regular -re",
    model: "vendre",
    intro: "Model: vendre. Drop -re to get the stem vend. With il/elle/on in the present, there is no extra ending. The futur simple drops the final e, so the stem is vendr. The passé composé uses avoir. The past participle does not change with the pronoun.",
    present: ruleRows("vend", ["s", "s", "", "ons", "ez", "ent"]),
    participle: [{ subject: "past participle", parts: [{ text: "vend", kind: "stem" }, { text: "u", kind: "ending" }] }],
    passe: RULE_SUBJECTS.map((subject, index) => splitCompound(subject, RULE_AVOIR[index], "vend", "u")),
    proche: RULE_SUBJECTS.map((subject, index) => splitCompound(subject, RULE_ALLER[index], "vend", "re")),
    simple: ruleRows("vendr", ["ai", "as", "a", "ons", "ez", "ont"]),
    imparfait: ruleRows("vend", ["ais", "ais", "ait", "ions", "iez", "aient"]),
  },
};

const STUDY_JUMPS = [
  { id: "present", label: "Present", group: "Present" },
  { id: "past-participle", label: "Past participle", group: "Past" },
  { id: "passe-compose", label: "Passé composé", group: "Past" },
  { id: "imparfait", label: "Imparfait", group: "Past" },
  { id: "plus-que-parfait", label: "Plus-que-parfait", group: "Past" },
  { id: "passe-simple", label: "Passé simple", group: "Past" },
  { id: "futur-proche", label: "Futur proche", group: "Future" },
  { id: "futur-simple", label: "Futur simple", group: "Future" },
  { id: "futur-anterieur", label: "Futur antérieur", group: "Future" },
  { id: "conditionnel", label: "Conditionnel", group: "Other moods" },
  { id: "conditionnel-passe", label: "Conditionnel passé", group: "Other moods" },
  { id: "subjonctif", label: "Subjonctif", group: "Other moods" },
  { id: "imperatif", label: "Impératif", group: "Other moods" },
] as const;

const TENSE_GUIDE: Record<
  string,
  { tense: StudyTense; meaning: string }
> = {
  Present: { tense: "present", meaning: "what is happening now, or what someone does" },
  "Past participle": { tense: "participle", meaning: "the past form used with avoir or être" },
  "Passé composé": { tense: "passe-compose", meaning: "a completed past action" },
  Imparfait: { tense: "imparfait", meaning: "what used to happen, or what was happening" },
  "Plus-que-parfait": { tense: "plus-que-parfait", meaning: "what had already happened before another past moment" },
  "Passé simple": { tense: "passe-simple", meaning: "a literary past, useful to recognise in reading" },
  "Futur proche": { tense: "futur-proche", meaning: "I am going to" },
  "Futur simple": { tense: "future", meaning: "I will" },
  "Futur antérieur": { tense: "futur-anterieur", meaning: "what will already have happened by a future moment" },
  Conditionnel: { tense: "conditionnel", meaning: "what would happen" },
  "Conditionnel passé": { tense: "conditionnel-passe", meaning: "what would have happened" },
  Subjonctif: { tense: "subjonctif", meaning: "a mood used after que for a wish, a doubt, or a necessity" },
  Impératif: { tense: "imperatif", meaning: "a command or a suggestion" },
};

function styleLabel(card: VerbCard): string {
  if (card.style === "type") return "Type the answer and check it";
  if (card.style === "ending") return card.tense === "passe-compose" ? "Pick the correct endings" : "Pick the correct ending";
  return "Choose the full form";
}

function questionLabel(question: TestQuestion): string {
  if (question === "imparfait") return "Imparfait";
  return TEST_QUESTIONS.find((item) => item.id === question)?.label ?? question;
}

function exampleFor(name: string, infinitive: string): { french: string; english: string } {
  const verb = conjugationFor(infinitive);
  const guide = TENSE_GUIDE[name];
  if (!verb || !guide) return { french: infinitive, english: infinitive };
  if (guide.tense === "participle") {
    return { french: verb.participle, english: englishParticiple(infinitive) };
  }
  if (guide.tense === "passe-compose") {
    const aux = verb.auxiliary === "être" ? "suis" : "ai";
    const participle = verb.agreement?.m ?? verb.participle;
    const french = aux === "ai" ? `j'ai ${participle}` : `je suis ${participle}`;
    return { french, english: englishSentence(infinitive, "passe-compose", "je") };
  }
  if (guide.tense === "plus-que-parfait") {
    const aux = verb.auxiliary === "être" ? "étais" : "avais";
    const participle = verb.agreement?.m ?? verb.participle;
    return {
      french: `j'${aux} ${participle}`,
      english: englishSentence(infinitive, "plus-que-parfait", "je"),
    };
  }
  if (guide.tense === "futur-anterieur") {
    const aux = verb.auxiliary === "être" ? "serai" : "aurai";
    const participle = verb.agreement?.m ?? verb.participle;
    const french = aux === "aurai" ? `j'aurai ${participle}` : `je serai ${participle}`;
    return { french, english: englishSentence(infinitive, "futur-anterieur", "je") };
  }
  if (guide.tense === "futur-proche") {
    return { french: `je vais ${infinitive}`, english: englishSentence(infinitive, "futur-proche", "je") };
  }
  if (guide.tense === "future") {
    return { french: withJe(verb.future?.[0] ?? infinitive), english: englishSentence(infinitive, "future", "je") };
  }
  if (guide.tense === "imparfait") {
    return { french: withJe(verb.imperfect[0]), english: englishSentence(infinitive, "imparfait", "je") };
  }
  if (guide.tense === "passe-simple") {
    const form = passeSimpleForms(verb)[0];
    return { french: withJe(form), english: englishSentence(infinitive, "passe-simple", "je") };
  }
  if (guide.tense === "conditionnel") {
    const form = conditionalForms(verb)[0];
    return { french: withJe(form), english: englishSentence(infinitive, "conditionnel", "je") };
  }
  if (guide.tense === "conditionnel-passe") {
    const aux = conditionnelPasseAuxiliary(verb)[0];
    const participle = verb.agreement?.m ?? verb.participle;
    return {
      french: `${withSubject("je", aux)} ${participle}`,
      english: englishSentence(infinitive, "conditionnel-passe", "je"),
    };
  }
  if (guide.tense === "subjonctif") {
    const form = subjunctiveForms(verb)[0];
    const french = /^[aeiouàâäéèêëîïôùûüh]/i.test(form) ? `que j'${form}` : `que je ${form}`;
    return { french, english: englishSentence(infinitive, "subjonctif", "je") };
  }
  if (guide.tense === "imperatif") {
    const form = imperativeForms(verb).tu;
    return { french: form, english: englishSentence(infinitive, "imperatif", "tu") };
  }
  const form = verb.present[0];
  return { french: withJe(form), english: englishSentence(infinitive, "present", "je") };
}

function withJe(form: string): string {
  return /^[aeiouàâäéèêëîïôùûüh]/i.test(form) ? `j'${form}` : `je ${form}`;
}

function tenseExplanation(name: string, infinitive: string): string {
  const guide = TENSE_GUIDE[name];
  if (!guide) return name;
  const example = exampleFor(name, infinitive);
  return `${name}: ${guide.meaning}. For example, ${example.french} means ${example.english}.`;
}

function TenseTitle({ name, infinitive }: { name: string; infinitive: string }) {
  return <p className="tense-explain">{tenseExplanation(name, infinitive)}</p>;
}

function TenseName({ name }: { name: string; stopClick?: boolean }) {
  return <span className="tense-name">{name}</span>;
}

function familyParticiple(infinitive: string): string {
  const verb = conjugationFor(infinitive);
  if (!verb) return infinitive;
  if (verb.auxiliary === "être" && verb.agreement) return `${verb.agreement.m} / ${verb.agreement.f}`;
  return verb.participle;
}

function CompoundFamily({ infinitive }: { infinitive: string }) {
  const verb = conjugationFor(infinitive);
  if (!verb) return null;
  const participle = familyParticiple(infinitive);
  const etre = verb.auxiliary === "être";
  const examples = [
    {
      name: "Passé composé",
      french: `${withSubject("je", etre ? "suis" : "ai")} ${participle}`,
      english: englishSentence(infinitive, "passe-compose", "je"),
    },
    {
      name: "Plus-que-parfait",
      french: `${withSubject("je", etre ? "étais" : "avais")} ${participle}`,
      english: englishSentence(infinitive, "plus-que-parfait", "je"),
    },
    {
      name: "Futur antérieur",
      french: `${withSubject("je", etre ? "serai" : "aurai")} ${participle}`,
      english: englishSentence(infinitive, "futur-anterieur", "je"),
    },
    {
      name: "Conditionnel passé",
      french: `${withSubject("je", etre ? "serais" : "aurais")} ${participle}`,
      english: englishSentence(infinitive, "conditionnel-passe", "je"),
    },
  ];
  return (
    <section id="compound-family" className="card study-section" style={{ marginBottom: 14 }}>
      <h2>{etre ? "The être family" : "The avoir family"}</h2>
      <p className="tense-explain">
        You do not need to learn each of these tenses independently. They use {verb.auxiliary} and the past participle of {infinitive}.
      </p>
      <div className="family-examples">
        {examples.map((example) => (
          <div key={example.name} className="family-example">
            <p>
              <strong>{example.name}:</strong> <span className="french">{example.french}</span>
            </p>
            <EnglishReveal text={example.english} id={`en-family-${example.name}`} />
          </div>
        ))}
      </div>
      <p className="muted small">
        {etre
          ? "The auxiliary changes. The past participle agrees with the subject: a man writes the first form, and a woman writes the second."
          : "The past participle stays the same in these examples. Only the auxiliary changes."}
      </p>
    </section>
  );
}

function stemBefore(form: string, ending: string): string {
  return form.endsWith(ending) ? form.slice(0, form.length - ending.length) : form;
}

function EndingPatterns({ infinitive }: { infinitive: string }) {
  const verb = conjugationFor(infinitive);
  if (!verb?.future) return null;
  const conditional = conditionalForms(verb);
  const rows = [
    ["je", "-ais", "-ai", "-ais"],
    ["tu", "-ais", "-as", "-ais"],
    ["il", "-ait", "-a", "-ait"],
    ["nous", "-ions", "-ons", "-ions"],
    ["vous", "-iez", "-ez", "-iez"],
    ["ils", "-aient", "-ont", "-aient"],
  ];
  return (
    <section id="ending-patterns" className="card study-section" style={{ marginBottom: 14 }}>
      <h2>The ending patterns</h2>
      <p className="tense-explain">
        Imparfait, futur simple, and conditionnel follow these endings. The imparfait and the conditionnel have identical endings but different stems.
      </p>
      <p className="muted small">
        For {infinitive}, the imparfait stem is {stemBefore(verb.imperfect[0], "ais")}, the futur simple stem is {stemBefore(verb.future[0], "ai")}, and the conditionnel stem is {stemBefore(conditional[0], "ais")}.
      </p>
      <div className="ending-table-wrap">
        <table className="ending-table">
          <thead>
            <tr>
              <th>Pronoun</th>
              <th>Imparfait</th>
              <th>Futur simple</th>
              <th>Conditionnel</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell) => (
                  <td key={cell}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function EnglishReveal({ text, id }: { text: string; id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="english-reveal">
      <button className="btn ghost" type="button" onClick={() => setOpen((value) => !value)}>
        {open ? "Hide English" : "Show English"}
      </button>
      {open ? (
        <p className="english-pop" role="status" id={id}>
          {text}
        </p>
      ) : null}
    </div>
  );
}

function splitEndingRow(subject: string, form: string, ending: string): RuleRow {
  const stem = form.endsWith(ending) ? form.slice(0, form.length - ending.length) : form;
  return splitRuleForm(subject, stem, form.endsWith(ending) ? ending : "");
}

function extraRuleSections(model: string): {
  past: { id: string; label: string; rows: RuleRow[] }[];
  later: { id: string; label: string; rows: RuleRow[] }[];
} {
  const verb = conjugationFor(model);
  if (!verb) return { past: [], later: [] };
  const imparfaitAux = ["avais", "avais", "avait", "avions", "aviez", "avaient"];
  const futureAux = ["aurai", "auras", "aura", "aurons", "aurez", "auront"];
  const participle = verb.participle;
  const simple = passeSimpleForms(verb);
  const conditional = conditionalForms(verb);
  const subjunctive = subjunctiveForms(verb);
  const imperative = imperativeForms(verb);
  const simpleEndings = model.endsWith("er")
    ? ["ai", "as", "a", "âmes", "âtes", "èrent"]
    : ["is", "is", "it", "îmes", "îtes", "irent"];
  return {
    past: [
      {
        id: "plus-que-parfait",
        label: "Plus-que-parfait",
        rows: RULE_SUBJECTS.map((subject, index) => splitCompound(subject, imparfaitAux[index], participle, "")),
      },
      {
        id: "passe-simple",
        label: "Passé simple",
        rows: RULE_SUBJECTS.map((subject, index) => splitEndingRow(subject, simple[index], simpleEndings[index])),
      },
    ],
    later: [
      {
        id: "futur-anterieur",
        label: "Futur antérieur",
        rows: RULE_SUBJECTS.map((subject, index) => splitCompound(subject, futureAux[index], participle, "")),
      },
      {
        id: "conditionnel",
        label: "Conditionnel",
        rows: RULE_SUBJECTS.map((subject, index) => splitEndingRow(subject, conditional[index], ["ais", "ais", "ait", "ions", "iez", "aient"][index])),
      },
      {
        id: "conditionnel-passe",
        label: "Conditionnel passé",
        rows: RULE_SUBJECTS.map((subject, index) =>
          splitCompound(subject, ["aurais", "aurais", "aurait", "aurions", "auriez", "auraient"][index], participle, ""),
        ),
      },
      {
        id: "subjonctif",
        label: "Subjonctif",
        rows: RULE_SUBJECTS.map((subject, index) => {
          const ending = ["e", "es", "e", "ions", "iez", "ent"][index];
          const row = splitEndingRow(subject, subjunctive[index], ending);
          const lead = row.parts[0];
          return {
            subject,
            parts: [{ text: lead.text.startsWith("j'") ? "que j'" : `que ${lead.text}`, kind: "plain" }, ...row.parts.slice(1)],
          };
        }),
      },
      {
        id: "imperatif",
        label: "Impératif",
        rows: [
          { subject: "tu", parts: [{ text: imperative.tu, kind: "plain" }] },
          { subject: "nous", parts: [{ text: imperative.nous, kind: "plain" }] },
          { subject: "vous", parts: [{ text: imperative.vous, kind: "plain" }] },
        ],
      },
    ],
  };
}

function RuleTable({ rows }: { rows: RuleRow[] }) {
  return (
    <div className="study-forms">
      {rows.map((row) => (
        <div key={row.subject} className="study-form-row">
          <span>{row.subject}</span>
          <strong>
            {row.parts.map((part, index) => (
              <span key={`${row.subject}-${index}`} className={part.kind === "plain" ? undefined : `rule-${part.kind}`}>
                {part.text}
              </span>
            ))}
          </strong>
        </div>
      ))}
    </div>
  );
}

function FormTable({ rows }: { rows: StudyRow[] }) {
  return (
    <div className="study-forms">
      {rows.map((row) => (
        <div key={row.subject} className="study-form-row">
          <span>{row.subject}</span>
          <strong>{row.form}</strong>
          <EnglishReveal text={row.english} id={`en-${row.subject}-${row.form}`} />
        </div>
      ))}
    </div>
  );
}

function BackLinks({
  onBackToVerbs,
  onBackToVerb,
}: {
  onBackToVerbs: () => void;
  onBackToVerb?: () => void;
}) {
  return (
    <div className="back-row">
      <button className="btn ghost" type="button" onClick={onBackToVerbs}>
        Back to verbs
      </button>
      {onBackToVerb ? (
        <button className="btn ghost" type="button" onClick={onBackToVerb}>
          Back to this verb
        </button>
      ) : null}
    </div>
  );
}

export function VerbPractice() {
  const [verb, setVerb] = useState<string | null>(null);
  const [mode, setMode] = useState<"card" | "study" | "test" | "imparfait" | "regular" | "rules">("card");
  const [ruleFamily, setRuleFamily] = useState<RuleFamily | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [items, setItems] = useState<VerbCard[]>([]);
  const [itemIndex, setItemIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [ending, setEnding] = useState<string | null>(null);
  const [aux, setAux] = useState<string | null>(null);
  const [participle, setParticiple] = useState<string | null>(null);
  const [choice, setChoice] = useState<string | null>(null);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [shown, setShown] = useState("");
  const [finished, setFinished] = useState(false);
  const [openGroups, setOpenGroups] = useState<string[]>(VERB_GROUPS.map((item) => item.id));
  const listScrollY = useRef(0);
  const restoreListScroll = useRef(false);
  const pendingGroupJump = useRef<string | null>(null);
  const verbRef = useRef(verb);
  const modeRef = useRef(mode);
  const returnToListRef = useRef<() => void>(() => {});
  verbRef.current = verb;
  modeRef.current = mode;

  const sheet = useMemo(() => (verb ? studySheet(verb) : null), [verb]);

  function rememberListScroll() {
    if (verbRef.current || modeRef.current === "regular" || modeRef.current === "rules") return;
    listScrollY.current = window.scrollY;
  }

  function pushPracticeState(state: VerbsHistory) {
    rememberListScroll();
    const current = window.history.state as VerbsHistory | null;
    if (current?.verbsView === "verb" || current?.verbsView === "regular" || current?.verbsView === "rules") {
      window.history.replaceState(state, "", window.location.href);
      return;
    }
    window.history.pushState(state, "", window.location.href);
  }

  function returnToList() {
    setVerb(null);
    setMode("card");
    setRuleFamily(null);
    setFinished(false);
    setItems([]);
    setItemIndex(0);
    resetAnswer();
    restoreListScroll.current = true;
  }
  returnToListRef.current = returnToList;

  useEffect(() => {
    function onPopState(event: PopStateEvent) {
      const state = event.state as VerbsHistory | null;
      if (state?.verbsView === "verb" && state.verb) {
        setVerb(state.verb);
        setMode("card");
        setFinished(false);
        resetAnswer();
        return;
      }
      if (state?.verbsView === "regular") {
        setVerb(null);
        setMode("regular");
        setRuleFamily(null);
        setItems(regularStructureDeck());
        setItemIndex(0);
        setFinished(false);
        resetAnswer();
        return;
      }
      if (state?.verbsView === "rules" && state.family) {
        setVerb(null);
        setMode("rules");
        setRuleFamily(state.family);
        setFinished(false);
        resetAnswer();
        return;
      }
      if (verbRef.current || modeRef.current === "regular" || modeRef.current === "rules") returnToListRef.current();
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useLayoutEffect(() => {
    if (pendingGroupJump.current) {
      const id = pendingGroupJump.current;
      pendingGroupJump.current = null;
      document.getElementById(id)?.scrollIntoView();
    }
    if (!restoreListScroll.current || verb || mode === "regular" || mode === "rules") return;
    restoreListScroll.current = false;
    const top = listScrollY.current;
    window.scrollTo(0, top);
    requestAnimationFrame(() => window.scrollTo(0, top));
  }, [verb, mode, openGroups]);

  const card = items[itemIndex];
  const question = mode === "imparfait" ? "imparfait" : mode === "regular" ? card?.question : TEST_QUESTIONS[questionIndex]?.id;

  function resetAnswer() {
    setTyped("");
    setEnding(null);
    setAux(null);
    setParticiple(null);
    setChoice(null);
    setResult(null);
    setShown("");
  }

  function backToVerbs() {
    const current = window.history.state as VerbsHistory | null;
    if (current?.verbsView === "verb" || current?.verbsView === "regular" || current?.verbsView === "rules") {
      window.history.back();
      return;
    }
    returnToList();
  }

  function openVerb(next: string) {
    pushPracticeState({ verbsView: "verb", verb: next });
    setVerb(next);
    setMode("card");
    setRuleFamily(null);
    setFinished(false);
    resetAnswer();
  }

  function setGroupOpen(id: string, open: boolean) {
    setOpenGroups((current) => {
      const has = current.includes(id);
      if (has === open) return current;
      return open ? [...current, id] : current.filter((item) => item !== id);
    });
  }

  function jumpToGroup(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    if (openGroups.includes(id)) {
      document.getElementById(id)?.scrollIntoView();
      return;
    }
    pendingGroupJump.current = id;
    setGroupOpen(id, true);
  }

  function openStudy() {
    setMode("study");
  }

  function backToThisVerb() {
    setMode("card");
    setFinished(false);
    resetAnswer();
  }

  function startTest(kind: "test" | "imparfait") {
    if (!verb) return;
    const first = kind === "imparfait" ? "imparfait" : TEST_QUESTIONS[0].id;
    setMode(kind);
    setQuestionIndex(0);
    setItems(testItemsForVerb(verb, first));
    setItemIndex(0);
    setFinished(false);
    resetAnswer();
  }

  function openRules(family: RuleFamily) {
    pushPracticeState({ verbsView: "rules", family });
    setVerb(null);
    setMode("rules");
    setRuleFamily(family);
    setFinished(false);
    resetAnswer();
    window.scrollTo(0, 0);
  }

  function startRegular() {
    pushPracticeState({ verbsView: "regular" });
    setVerb(null);
    setMode("regular");
    setRuleFamily(null);
    setItems(regularStructureDeck());
    setItemIndex(0);
    setFinished(false);
    resetAnswer();
  }

  function nextItem() {
    if (mode === "regular") {
      if (itemIndex + 1 < items.length) {
        setItemIndex((value) => value + 1);
        resetAnswer();
        return;
      }
      setFinished(true);
      resetAnswer();
      return;
    }
    if (!verb || !question) return;
    if (itemIndex + 1 < items.length) {
      setItemIndex((value) => value + 1);
      resetAnswer();
      return;
    }
    if (mode === "test" && questionIndex + 1 < TEST_QUESTIONS.length) {
      const nextQuestion = TEST_QUESTIONS[questionIndex + 1].id;
      setQuestionIndex((value) => value + 1);
      setItems(testItemsForVerb(verb, nextQuestion));
      setItemIndex(0);
      resetAnswer();
      return;
    }
    setFinished(true);
    resetAnswer();
  }

  function mark(next: CheckResult, correct: string) {
    setResult(next);
    setShown(correct);
  }

  function checkType() {
    if (!card) return;
    const checked = checkTypedAnswer(typed, card.accepted);
    mark(checked.result, checked.shown);
  }

  function checkEnding() {
    if (!card) return;
    if (card.tense === "passe-compose") {
      if (!aux || !participle || !card.aux || !card.acceptedParticiples) return;
      const ok = aux === card.aux && card.acceptedParticiples.includes(participle);
      mark(ok ? "right" : "wrong", card.preferred);
      return;
    }
    if (!ending || !card.ending) return;
    mark(ending === card.ending ? "right" : "wrong", card.preferred);
  }

  function checkChoice(option: string) {
    if (!card || result) return;
    setChoice(option);
    mark(card.accepted.includes(option) ? "right" : "wrong", card.preferred);
  }

  if (mode === "regular") {
    if (finished) {
      return (
        <main className="book">
          <BackLinks onBackToVerbs={backToVerbs} />
          <p className="kicker">Regular structure</p>
          <h1>Regular -er, -ir, and -re</h1>
          <p className="lede">The regular-structure practice is finished.</p>
          <div className="row">
            <button className="btn" type="button" onClick={startRegular}>
              Practise again
            </button>
            <button className="btn ghost" type="button" onClick={backToVerbs}>
              Back to verbs
            </button>
          </div>
        </main>
      );
    }

    if (!card || !question) {
      return (
        <main className="book">
          <BackLinks onBackToVerbs={backToVerbs} />
          <h1>Regular structure</h1>
          <p>Preparing the practice.</p>
        </main>
      );
    }

    const answered = result !== null;
    return (
      <main className="book">
        <BackLinks onBackToVerbs={backToVerbs} />
        <p className="kicker">
          Regular structure · {verbGroup(card.infinitive)} · <TenseName name={questionLabel(question)} />
        </p>
        <h1>{card.infinitive}</h1>
        <p className="lede">
          Question {itemIndex + 1} of {items.length}. <TenseName name={questionLabel(question)} />
          {card.subject ? ` · ${card.subject}` : ""}. {styleLabel(card)}.
        </p>
        <p className="tense-explain">{tenseExplanation(questionLabel(question), card.infinitive)}</p>
        <section className="card flash">
          <p className="muted small">{card.infinitive}</p>
          <p className="french">{card.prompt}</p>
          <EnglishReveal key={card.id} text={card.english} id="en-regular" />
          {card.style === "type" ? (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (!answered) checkType();
              }}
            >
              <label className="small" htmlFor="verb-answer">
                {card.question === "participle" ? "Type the past participle." : "Type the full form, including the subject."}
              </label>
              <input
                id="verb-answer"
                className="verb-input"
                value={typed}
                onChange={(event) => setTyped(event.target.value)}
                disabled={answered}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
              />
              <div className="row" style={{ marginTop: 12 }}>
                <button className="btn" type="submit" disabled={answered || typed.trim().length === 0}>
                  Check
                </button>
              </div>
            </form>
          ) : null}

          {card.style === "ending" && card.tense !== "passe-compose" ? (
            <div>
              <div className="row">
                {card.endingOptions?.map((option) => (
                  <button
                    key={option}
                    className={`btn ghost${ending === option ? " picked" : ""}`}
                    type="button"
                    disabled={answered}
                    onClick={() => setEnding(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <div className="row" style={{ marginTop: 12 }}>
                <button className="btn" type="button" disabled={answered || !ending} onClick={checkEnding}>
                  Check
                </button>
              </div>
            </div>
          ) : null}

          {card.style === "ending" && card.tense === "passe-compose" ? (
            <div>
              <p className="small">Auxiliary</p>
              <div className="row">
                {card.auxOptions?.map((option) => (
                  <button
                    key={`${option}-aux`}
                    className={`btn ghost${aux === option ? " picked" : ""}`}
                    type="button"
                    disabled={answered}
                    onClick={() => setAux(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <p className="small" style={{ marginTop: 12 }}>
                Past participle
              </p>
              <div className="row">
                {card.participleOptions?.map((option) => (
                  <button
                    key={`${option}-part`}
                    className={`btn ghost${participle === option ? " picked" : ""}`}
                    type="button"
                    disabled={answered}
                    onClick={() => setParticiple(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <div className="row" style={{ marginTop: 12 }}>
                <button className="btn" type="button" disabled={answered || !aux || !participle} onClick={checkEnding}>
                  Check
                </button>
              </div>
            </div>
          ) : null}

          {card.style === "choice" ? (
            <div>
              {card.choices?.map((option) => {
                const state = !answered ? "" : card.accepted.includes(option) ? " correct" : option === choice ? " wrong" : "";
                return (
                  <button
                    key={option}
                    className={`choice${state}`}
                    type="button"
                    disabled={answered}
                    onClick={() => checkChoice(option)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          ) : null}

          {result === "right" ? <p className="feedback ok">Right. {shown}</p> : null}
          {result === "close" ? <p className="feedback close">Close. The accents differ. The correct spelling is {shown}.</p> : null}
          {result === "wrong" ? <p className="feedback bad">Not yet. The correct form is {shown}.</p> : null}
          {answered && card.note ? <p className="muted small">{card.note}</p> : null}
          {answered ? (
            <div className="row" style={{ marginTop: 12 }}>
              <button className="btn" type="button" onClick={nextItem}>
                Next
              </button>
            </div>
          ) : null}
        </section>
      </main>
    );
  }

  if (mode === "rules" && ruleFamily) {
    const page = RULE_PAGES[ruleFamily];
    const extra = extraRuleSections(page.model);
    const sections = [
      { id: "present", label: "Present", group: "Present", rows: page.present },
      { id: "past-participle", label: "Past participle", group: "Past", rows: page.participle },
      { id: "passe-compose", label: "Passé composé", group: "Past", rows: page.passe },
      { id: "imparfait", label: "Imparfait", group: "Past", rows: page.imparfait },
      ...extra.past.map((section) => ({ ...section, group: "Past" })),
      { id: "futur-proche", label: "Futur proche", group: "Future", rows: page.proche },
      { id: "futur-simple", label: "Futur simple", group: "Future", rows: page.simple },
      ...extra.later.map((section) => ({
        ...section,
        group: section.id === "futur-anterieur" ? "Future" : "Other moods",
      })),
    ];
    return (
      <main className="book">
        <BackLinks onBackToVerbs={backToVerbs} />
        <p className="kicker">{page.family}</p>
        <h1>{page.label}</h1>
        <p className="lede">{page.intro}</p>
        {page.spellingNote ? <p className="muted small">{page.spellingNote}</p> : null}
        <CompoundFamily infinitive={page.model} />
        <EndingPatterns infinitive={page.model} />
        <nav className="study-jump" aria-label="Rule sections">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.label}
            </a>
          ))}
        </nav>
        {sections.map((section, index) => (
          <div key={section.id}>
            {index === 0 || sections[index - 1].group !== section.group ? (
              <p className="tense-group">{section.group}</p>
            ) : null}
            <section id={section.id} className="card study-section" style={{ marginBottom: 14 }}>
              <h2>{section.label}</h2>
              <p className="tense-explain">{tenseExplanation(section.label, page.model)}</p>
              <RuleTable rows={section.rows} />
            </section>
          </div>
        ))}
      </main>
    );
  }

  if (!verb) {
    const regularCount = PRACTICE_VERBS.filter((item) => isRegularVerb(item)).length;
    return (
      <main className="book">
        <p className="kicker">Conjugation</p>
        <h1>Verbs</h1>
        <p className="lede">
          Open one verb. Study shows its forms. Test asks you to produce them. Each test has five questions: present
          for every pronoun, the past participle, the passé composé, the futur proche, and the futur simple. Imparfait
          stays available in study and in its own test.
        </p>
        <div className="row">
          <button className="btn" type="button" onClick={() => openVerb(randomPracticeVerb())}>
            Random verb
          </button>
          <button className="btn ghost" type="button" onClick={startRegular}>
            Regular structure
          </button>
        </div>
        <p className="muted small" style={{ marginTop: 16 }}>
          {PRACTICE_VERBS.length} verbs: {regularCount} regular -er, -ir, and -re verbs, including parler, finir, and
          vendre, plus the twenty irregular verbs and their families. Futur simple means I will, as in je parlerai.
          Futur proche means I am going to, as in je vais parler. A typed answer needs the right form. If only the
          accents differ, the card says it was close and shows the correct spelling. Regular structure practises the
          -er, -ir, and -re patterns with several regular verbs.
        </p>
        <nav className="verb-group-nav" aria-label="Verb groups">
          {VERB_GROUPS.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={(event) => jumpToGroup(event, item.id)}>
              {item.label}
            </a>
          ))}
        </nav>
        {VERB_GROUPS.map((item) => {
          const verbs = verbsInGroup(item.group);
          return (
            <details
              key={item.id}
              id={item.id}
              className="fold verb-group"
              open={openGroups.includes(item.id)}
              onToggle={(event) => setGroupOpen(item.id, event.currentTarget.open)}
            >
              <summary>{item.label}</summary>
              <div className="fold-body">
                <div className="verb-pick">
                  {item.id === "regular-er" || item.id === "regular-ir" || item.id === "regular-re" ? (
                    <button className="word-btn rules-btn" type="button" onClick={() => openRules(item.id)}>
                      {RULE_PAGES[item.id].label}
                    </button>
                  ) : null}
                  {verbs.map((name) => (
                    <button
                      key={name}
                      className={item.id === "irregular" ? "word-btn irregular-btn" : "word-btn"}
                      type="button"
                      onClick={() => openVerb(name)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            </details>
          );
        })}
      </main>
    );
  }

  if (!sheet) return null;

  if (mode === "card") {
    return (
      <main className="book">
        <BackLinks onBackToVerbs={backToVerbs} />
        <p className="kicker">{sheet.group}</p>
        <h1>{sheet.infinitive}</h1>
        <EnglishReveal text={sheet.english} id="en-infinitive" />
        <p className="lede">Study shows the forms. Test asks for the present, the past participle, the passé composé, the futur proche, and the futur simple.</p>
        <CompoundFamily infinitive={sheet.infinitive} />
        <EndingPatterns infinitive={sheet.infinitive} />
        <div className="row">
          <button className="btn" type="button" onClick={openStudy}>
            Study
          </button>
          <button className="btn" type="button" onClick={() => startTest("test")}>
            Test
          </button>
          <button className="btn ghost" type="button" onClick={() => startTest("imparfait")}>
            Test Imparfait
          </button>
          <button className="btn ghost" type="button" onClick={backToVerbs}>
            Back to verbs
          </button>
        </div>
      </main>
    );
  }

  if (mode === "study") {
    return (
      <main className="book">
        <BackLinks onBackToVerbs={backToVerbs} onBackToVerb={backToThisVerb} />
        <p className="kicker">Study · {sheet.group}</p>
        <h1>{sheet.infinitive}</h1>
        <EnglishReveal text={sheet.english} id="en-study-infinitive" />
        <CompoundFamily infinitive={sheet.infinitive} />
        <EndingPatterns infinitive={sheet.infinitive} />
        <nav className="study-jump" aria-label="Study sections">
          {STUDY_JUMPS.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>
        <p className="tense-group">Present</p>
        <section id="present" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Present</h2>
          <TenseTitle name="Present" infinitive={sheet.infinitive} />
          <FormTable rows={sheet.present} />
        </section>
        <p className="tense-group">Past</p>
        <section id="past-participle" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Past participle</h2>
          <TenseTitle name="Past participle" infinitive={sheet.infinitive} />
          <p className="french">{sheet.participle}</p>
          {sheet.agreement ? <p className="muted">Agreement: {sheet.agreement}</p> : null}
          <EnglishReveal text={sheet.participleEnglish} id="en-participle" />
        </section>
        <section id="passe-compose" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Passé composé</h2>
          <TenseTitle name="Passé composé" infinitive={sheet.infinitive} />
          <p className="muted small">Auxiliary: {sheet.auxiliary}</p>
          <FormTable rows={sheet.passeCompose} />
        </section>
        <section id="imparfait" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Imparfait</h2>
          <TenseTitle name="Imparfait" infinitive={sheet.infinitive} />
          <FormTable rows={sheet.imparfait} />
        </section>
        <section id="plus-que-parfait" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Plus-que-parfait</h2>
          <TenseTitle name="Plus-que-parfait" infinitive={sheet.infinitive} />
          <p className="muted small">Auxiliary: {sheet.auxiliary}</p>
          <FormTable rows={sheet.plusQueParfait} />
        </section>
        <section id="passe-simple" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Passé simple</h2>
          <TenseTitle name="Passé simple" infinitive={sheet.infinitive} />
          <FormTable rows={sheet.passeSimple} />
        </section>
        <p className="tense-group">Future</p>
        <section id="futur-proche" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Futur proche</h2>
          <TenseTitle name="Futur proche" infinitive={sheet.infinitive} />
          <FormTable rows={sheet.futurProche} />
        </section>
        <section id="futur-simple" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Futur simple</h2>
          <TenseTitle name="Futur simple" infinitive={sheet.infinitive} />
          <FormTable rows={sheet.future} />
        </section>
        <section id="futur-anterieur" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Futur antérieur</h2>
          <TenseTitle name="Futur antérieur" infinitive={sheet.infinitive} />
          <p className="muted small">Auxiliary: {sheet.auxiliary}</p>
          <FormTable rows={sheet.futurAnterieur} />
        </section>
        <p className="tense-group">Other moods</p>
        <section id="conditionnel" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Conditionnel</h2>
          <TenseTitle name="Conditionnel" infinitive={sheet.infinitive} />
          <FormTable rows={sheet.conditionnel} />
        </section>
        <section id="conditionnel-passe" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Conditionnel passé</h2>
          <TenseTitle name="Conditionnel passé" infinitive={sheet.infinitive} />
          <p className="muted small">Auxiliary: {sheet.auxiliary}</p>
          <FormTable rows={sheet.conditionnelPasse} />
        </section>
        <section id="subjonctif" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Subjonctif</h2>
          <TenseTitle name="Subjonctif" infinitive={sheet.infinitive} />
          <FormTable rows={sheet.subjonctif} />
        </section>
        <section id="imperatif" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Impératif</h2>
          <TenseTitle name="Impératif" infinitive={sheet.infinitive} />
          <p className="muted small">The imperative has no je form. The forms that exist are tu, nous, and vous.</p>
          <FormTable rows={sheet.imperatif} />
        </section>
        <div className="row">
          <button className="btn" type="button" onClick={() => startTest("test")}>
            Test
          </button>
          <button className="btn ghost" type="button" onClick={() => startTest("imparfait")}>
            Test Imparfait
          </button>
          <button className="btn ghost" type="button" onClick={backToThisVerb}>
            Back to this verb
          </button>
          <button className="btn ghost" type="button" onClick={backToVerbs}>
            Back to verbs
          </button>
        </div>
      </main>
    );
  }

  if (finished) {
    return (
      <main className="book">
        <BackLinks onBackToVerbs={backToVerbs} onBackToVerb={backToThisVerb} />
        <p className="kicker">{mode === "imparfait" ? <TenseName name="Imparfait" /> : "Test"}</p>
        <h1>{sheet.infinitive}</h1>
        <p className="lede">
          {mode === "imparfait" ? "The imparfait test is finished." : "The five questions are finished."}
        </p>
        <div className="row">
          <button className="btn" type="button" onClick={openStudy}>
            Study
          </button>
          <button className="btn" type="button" onClick={() => startTest(mode === "imparfait" ? "imparfait" : "test")}>
            Test again
          </button>
          <button className="btn ghost" type="button" onClick={() => openVerb(randomPracticeVerb())}>
            Random verb
          </button>
          <button className="btn ghost" type="button" onClick={backToVerbs}>
            Back to verbs
          </button>
        </div>
      </main>
    );
  }

  if (!card || !question) {
    return (
      <main className="book">
        <BackLinks onBackToVerbs={backToVerbs} onBackToVerb={backToThisVerb} />
        <h1>Verbs</h1>
        <p>Preparing the test.</p>
      </main>
    );
  }

  const answered = result !== null;
  const questionNumber = mode === "imparfait" ? null : questionIndex + 1;

  return (
    <main className="book">
      <BackLinks onBackToVerbs={backToVerbs} onBackToVerb={backToThisVerb} />
      <p className="kicker">
        {sheet.infinitive} · <TenseName name={questionLabel(question)} />
      </p>
      <h1>Test</h1>
      {mode === "test" ? (
        <ol className="question-steps" aria-label="Test questions">
          {TEST_QUESTIONS.map((item, index) => (
            <li key={item.id} className={index === questionIndex ? "on" : undefined}>
              {index + 1} <TenseName name={item.label} />
            </li>
          ))}
        </ol>
      ) : null}
      <p className="lede">
        {questionNumber ? `Question ${questionNumber} of ${TEST_QUESTIONS.length}. ` : ""}
        <TenseName name={questionLabel(question)} />
        {card.subject ? ` · ${card.subject}` : ""}. {styleLabel(card)}.
      </p>
      <p className="tense-explain">{tenseExplanation(questionLabel(question), sheet.infinitive)}</p>
      <section className="card flash">
        <p className="muted small">{card.infinitive}</p>
        <p className="french">{card.prompt}</p>
        <EnglishReveal key={card.id} text={card.english} id="en-test" />
        {card.style === "type" ? (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!answered) checkType();
            }}
          >
            <label className="small" htmlFor="verb-answer">
              {card.question === "participle" ? "Type the past participle." : "Type the full form, including the subject."}
            </label>
            <input
              id="verb-answer"
              className="verb-input"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              disabled={answered}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
            />
            <div className="row" style={{ marginTop: 12 }}>
              <button className="btn" type="submit" disabled={answered || typed.trim().length === 0}>
                Check
              </button>
            </div>
          </form>
        ) : null}

        {card.style === "ending" && card.tense !== "passe-compose" ? (
          <div>
            <div className="row">
              {card.endingOptions?.map((option) => (
                <button
                  key={option}
                  className={`btn ghost${ending === option ? " picked" : ""}`}
                  type="button"
                  disabled={answered}
                  onClick={() => setEnding(option)}
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="row" style={{ marginTop: 12 }}>
              <button className="btn" type="button" disabled={answered || !ending} onClick={checkEnding}>
                Check
              </button>
            </div>
          </div>
        ) : null}

        {card.style === "ending" && card.tense === "passe-compose" ? (
          <div>
            <p className="small">Auxiliary</p>
            <div className="row">
              {card.auxOptions?.map((option) => (
                <button
                  key={`${option}-aux`}
                  className={`btn ghost${aux === option ? " picked" : ""}`}
                  type="button"
                  disabled={answered}
                  onClick={() => setAux(option)}
                >
                  {option}
                </button>
              ))}
            </div>
            <p className="small" style={{ marginTop: 12 }}>
              Past participle
            </p>
            <div className="row">
              {card.participleOptions?.map((option) => (
                <button
                  key={`${option}-part`}
                  className={`btn ghost${participle === option ? " picked" : ""}`}
                  type="button"
                  disabled={answered}
                  onClick={() => setParticiple(option)}
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="row" style={{ marginTop: 12 }}>
              <button className="btn" type="button" disabled={answered || !aux || !participle} onClick={checkEnding}>
                Check
              </button>
            </div>
          </div>
        ) : null}

        {card.style === "choice" ? (
          <div>
            {card.choices?.map((option) => {
              const state = !answered ? "" : card.accepted.includes(option) ? " correct" : option === choice ? " wrong" : "";
              return (
                <button
                  key={option}
                  className={`choice${state}`}
                  type="button"
                  disabled={answered}
                  onClick={() => checkChoice(option)}
                >
                  {option}
                </button>
              );
            })}
          </div>
        ) : null}

        {result === "right" ? <p className="feedback ok">Right. {shown}</p> : null}
        {result === "close" ? <p className="feedback close">Close. The accents differ. The correct spelling is {shown}.</p> : null}
        {result === "wrong" ? <p className="feedback bad">Not yet. The correct form is {shown}.</p> : null}
        {answered && card.note ? <p className="muted small">{card.note}</p> : null}
        {answered ? (
          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn" type="button" onClick={nextItem}>
              Next
            </button>
          </div>
        ) : null}
      </section>
      <p className="muted small" style={{ marginTop: 12 }}>
        {verbGroup(sheet.infinitive)}
      </p>
    </main>
  );
}
