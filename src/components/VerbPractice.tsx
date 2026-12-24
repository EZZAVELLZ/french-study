"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import {
  checkTypedAnswer,
  isRegularVerb,
  PRACTICE_VERBS,
  randomPracticeVerb,
  regularStructureDeck,
  FUTUR_PROCHE_NOTE,
  FUTUR_SIMPLE_NOTE,
  studySheet,
  testItemsForVerb,
  verbGroup,
  verbsInGroup,
  type CheckResult,
  type StudyRow,
  type TestQuestion,
  type VerbCard,
} from "@/data/verb-practice";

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
    participle: ruleRows("parl", ["é", "é", "é", "é", "é", "é"]),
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
    participle: ruleRows("fin", ["i", "i", "i", "i", "i", "i"]),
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
    participle: ruleRows("vend", ["u", "u", "u", "u", "u", "u"]),
    passe: RULE_SUBJECTS.map((subject, index) => splitCompound(subject, RULE_AVOIR[index], "vend", "u")),
    proche: RULE_SUBJECTS.map((subject, index) => splitCompound(subject, RULE_ALLER[index], "vend", "re")),
    simple: ruleRows("vendr", ["ai", "as", "a", "ons", "ez", "ont"]),
    imparfait: ruleRows("vend", ["ais", "ais", "ait", "ions", "iez", "aient"]),
  },
};

const STUDY_JUMPS = [
  { id: "present", label: "Present" },
  { id: "past-participle", label: "Past participle" },
  { id: "passe-compose", label: "Passé composé" },
  { id: "futur-proche", label: "Futur proche" },
  { id: "futur-simple", label: "Futur simple" },
  { id: "imparfait", label: "Imparfait" },
] as const;

function styleLabel(card: VerbCard): string {
  if (card.style === "type") return "Type the answer and check it";
  if (card.style === "ending") return card.tense === "passe-compose" ? "Pick the correct endings" : "Pick the correct ending";
  return "Choose the full form";
}

function questionLabel(question: TestQuestion): string {
  if (question === "imparfait") return "Imparfait";
  return TEST_QUESTIONS.find((item) => item.id === question)?.label ?? question;
}

function futureNote(question: TestQuestion | undefined): string | null {
  if (question === "future") return FUTUR_SIMPLE_NOTE;
  if (question === "futur-proche") return FUTUR_PROCHE_NOTE;
  return null;
}

const TENSE_HINTS: Record<string, string> = {
  Present: "Present: what is happening now. Je parle means I speak, or I am speaking.",
  Imparfait: "Imparfait: what used to happen, or what was happening. Je parlais means I used to speak, or I was speaking.",
  "Passé composé": "Passé composé: a completed past action. J'ai parlé means I spoke, or I have spoken.",
  "Futur simple": "Futur simple: I will. Je parlerai means I will speak.",
  "Futur proche": "Futur proche: I am going to. Je vais parler means I am going to speak.",
  "Past participle": "Past participle: the past form used with avoir or être. Parlé means spoken.",
};

function TenseName({ name, stopClick = false }: { name: string; stopClick?: boolean }) {
  const hint = TENSE_HINTS[name];
  const [open, setOpen] = useState(false);
  if (!hint) return <>{name}</>;

  function show() {
    setOpen(true);
  }

  function hide() {
    setOpen(false);
  }

  function onClick(event: MouseEvent<HTMLSpanElement>) {
    if (stopClick) {
      event.preventDefault();
      event.stopPropagation();
    }
    setOpen(true);
  }

  return (
    <span
      className="tense-name"
      tabIndex={0}
      aria-expanded={open}
      aria-label={`${name}. ${hint}`}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === "Escape") hide();
      }}
    >
      {name}
      {open ? (
        <span className="tense-hint" role="tooltip">
          {hint}
        </span>
      ) : null}
    </span>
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
  const [openGroups, setOpenGroups] = useState<string[]>([]);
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
        {futureNote(question) ? <p className="muted small">{futureNote(question)}</p> : null}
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
    const sections = [
      { id: "present", label: "Present", rows: page.present },
      { id: "past-participle", label: "Past participle", rows: page.participle },
      { id: "passe-compose", label: "Passé composé", rows: page.passe },
      { id: "futur-proche", label: "Futur proche", rows: page.proche },
      { id: "futur-simple", label: "Futur simple", rows: page.simple },
      { id: "imparfait", label: "Imparfait", rows: page.imparfait },
    ];
    return (
      <main className="book">
        <BackLinks onBackToVerbs={backToVerbs} />
        <p className="kicker">{page.family}</p>
        <h1>{page.label}</h1>
        <p className="lede">{page.intro}</p>
        {page.spellingNote ? <p className="muted small">{page.spellingNote}</p> : null}
        <nav className="study-jump" aria-label="Rule sections">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              <TenseName name={section.label} />
            </a>
          ))}
        </nav>
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="card study-section" style={{ marginBottom: 14 }}>
            <h2>
              <TenseName name={section.label} />
            </h2>
            <RuleTable rows={section.rows} />
          </section>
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
                    <button key={name} className="word-btn" type="button" onClick={() => openVerb(name)}>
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
        <div className="row">
          <button className="btn" type="button" onClick={openStudy}>
            Study
          </button>
          <button className="btn" type="button" onClick={() => startTest("test")}>
            Test
          </button>
          <button className="btn ghost" type="button" onClick={() => startTest("imparfait")}>
            Test <TenseName name="Imparfait" stopClick />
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
        <nav className="study-jump" aria-label="Study sections">
          {STUDY_JUMPS.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              <TenseName name={item.label} />
            </a>
          ))}
        </nav>
        <section id="present" className="card study-section" style={{ marginBottom: 14 }}>
          <h2><TenseName name="Present" /></h2>
          <FormTable rows={sheet.present} />
        </section>
        <section id="past-participle" className="card study-section" style={{ marginBottom: 14 }}>
          <h2><TenseName name="Past participle" /></h2>
          <p className="french">{sheet.participle}</p>
          {sheet.agreement ? <p className="muted">Agreement: {sheet.agreement}</p> : null}
          <EnglishReveal text={sheet.participleEnglish} id="en-participle" />
        </section>
        <section id="passe-compose" className="card study-section" style={{ marginBottom: 14 }}>
          <h2><TenseName name="Passé composé" /></h2>
          <p className="muted small">Auxiliary: {sheet.auxiliary}</p>
          <FormTable rows={sheet.passeCompose} />
        </section>
        <section id="futur-proche" className="card study-section" style={{ marginBottom: 14 }}>
          <h2><TenseName name="Futur proche" /></h2>
          <p className="muted small">{FUTUR_PROCHE_NOTE}</p>
          <FormTable rows={sheet.futurProche} />
        </section>
        <section id="futur-simple" className="card study-section" style={{ marginBottom: 14 }}>
          <h2><TenseName name="Futur simple" /></h2>
          <p className="muted small">{FUTUR_SIMPLE_NOTE}</p>
          <FormTable rows={sheet.future} />
        </section>
        <section id="imparfait" className="card study-section" style={{ marginBottom: 14 }}>
          <h2><TenseName name="Imparfait" /></h2>
          <FormTable rows={sheet.imparfait} />
        </section>
        <div className="row">
          <button className="btn" type="button" onClick={() => startTest("test")}>
            Test
          </button>
          <button className="btn ghost" type="button" onClick={() => startTest("imparfait")}>
            Test <TenseName name="Imparfait" stopClick />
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
      {futureNote(question) ? <p className="muted small">{futureNote(question)}</p> : null}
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
