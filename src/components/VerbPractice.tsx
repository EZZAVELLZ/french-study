"use client";

import { useMemo, useState } from "react";
import {
  checkTypedAnswer,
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
  type TestQuestion,
  type VerbCard,
} from "@/data/verb-practice";

const FOUR_QUESTIONS: { id: TestQuestion; label: string }[] = [
  { id: "present", label: "Present" },
  { id: "participle", label: "Past participle" },
  { id: "passe-compose", label: "Passé composé" },
  { id: "future", label: "Future" },
];

const VERB_GROUPS = [
  { id: "regular-er", label: "Regular -er", group: "Regular -er" },
  { id: "regular-ir", label: "Regular -ir", group: "Regular -ir" },
  { id: "regular-re", label: "Regular -re", group: "Regular -re" },
  { id: "irregular", label: "Irregular", group: "Irregular" },
] as const;

const STUDY_JUMPS = [
  { id: "present", label: "Present" },
  { id: "past-participle", label: "Past participle" },
  { id: "passe-compose", label: "Passé composé" },
  { id: "future", label: "Future" },
  { id: "imparfait", label: "Imparfait" },
] as const;

function styleLabel(card: VerbCard): string {
  if (card.style === "type") return "Type the answer and check it";
  if (card.style === "ending") return card.tense === "passe-compose" ? "Pick the correct endings" : "Pick the correct ending";
  return "Choose the full form";
}

function questionLabel(question: TestQuestion): string {
  if (question === "imparfait") return "Imparfait";
  return FOUR_QUESTIONS.find((item) => item.id === question)?.label ?? question;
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
  const [mode, setMode] = useState<"card" | "study" | "test" | "imparfait" | "regular">("card");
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

  const sheet = useMemo(() => (verb ? studySheet(verb) : null), [verb]);
  const card = items[itemIndex];
  const question = mode === "imparfait" ? "imparfait" : mode === "regular" ? card?.question : FOUR_QUESTIONS[questionIndex]?.id;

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
    setVerb(null);
    setMode("card");
    setFinished(false);
    setItems([]);
    setItemIndex(0);
    resetAnswer();
  }

  function openVerb(next: string) {
    setVerb(next);
    setMode("card");
    setFinished(false);
    resetAnswer();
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
    const first = kind === "imparfait" ? "imparfait" : FOUR_QUESTIONS[0].id;
    setMode(kind);
    setQuestionIndex(0);
    setItems(testItemsForVerb(verb, first));
    setItemIndex(0);
    setFinished(false);
    resetAnswer();
  }

  function startRegular() {
    setVerb(null);
    setMode("regular");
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
    if (mode === "test" && questionIndex + 1 < FOUR_QUESTIONS.length) {
      const nextQuestion = FOUR_QUESTIONS[questionIndex + 1].id;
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
          Regular structure · {verbGroup(card.infinitive)} · {questionLabel(question)}
        </p>
        <h1>{card.infinitive}</h1>
        <p className="lede">
          Question {itemIndex + 1} of {items.length}. {questionLabel(question)}
          {card.subject ? ` · ${card.subject}` : ""}. {styleLabel(card)}.
        </p>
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

  if (!verb) {
    const regularCount = PRACTICE_VERBS.filter((item) => isRegularVerb(item)).length;
    return (
      <main className="book">
        <p className="kicker">Conjugation</p>
        <h1>Verbs</h1>
        <p className="lede">
          Open one verb. Study shows its forms. Test asks you to produce them. Each test has four questions: present
          for every pronoun, the past participle, the passé composé, and the future. Imparfait stays available in study
          and in its own test.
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
          vendre, plus the twenty irregular verbs and their families. Future means the futur simple. A typed answer
          needs the right form. If only the accents differ, the card says it was close and shows the correct spelling.
          Regular structure practises the -er, -ir, and -re patterns with several regular verbs.
        </p>
        <nav className="verb-group-nav" aria-label="Verb groups">
          {VERB_GROUPS.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>
        {VERB_GROUPS.map((item) => {
          const verbs = verbsInGroup(item.group);
          return (
            <section key={item.id} id={item.id} className="verb-group">
              <h2>{item.label}</h2>
              <div className="verb-pick">
                {verbs.map((name) => (
                  <button key={name} className="word-btn" type="button" onClick={() => openVerb(name)}>
                    {name}
                  </button>
                ))}
              </div>
            </section>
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
        <p className="lede">Study shows the forms. Test asks for the present, the past participle, the passé composé, and the future.</p>
        <div className="row">
          <button className="btn" type="button" onClick={openStudy}>
            Study
          </button>
          <button className="btn" type="button" onClick={() => startTest("test")}>
            Test
          </button>
          <button className="btn ghost" type="button" onClick={() => startTest("imparfait")}>
            Test imparfait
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
              {item.label}
            </a>
          ))}
        </nav>
        <section id="present" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Present</h2>
          <FormTable rows={sheet.present} />
        </section>
        <section id="past-participle" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Past participle</h2>
          <p className="french">{sheet.participle}</p>
          {sheet.agreement ? <p className="muted">Agreement: {sheet.agreement}</p> : null}
          <EnglishReveal text={sheet.participleEnglish} id="en-participle" />
        </section>
        <section id="passe-compose" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Passé composé</h2>
          <p className="muted small">Auxiliary: {sheet.auxiliary}</p>
          <FormTable rows={sheet.passeCompose} />
        </section>
        <section id="future" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Future</h2>
          <FormTable rows={sheet.future} />
        </section>
        <section id="imparfait" className="card study-section" style={{ marginBottom: 14 }}>
          <h2>Imparfait</h2>
          <FormTable rows={sheet.imparfait} />
        </section>
        <div className="row">
          <button className="btn" type="button" onClick={() => startTest("test")}>
            Test
          </button>
          <button className="btn ghost" type="button" onClick={() => startTest("imparfait")}>
            Test imparfait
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
        <p className="kicker">{mode === "imparfait" ? "Imparfait" : "Test"}</p>
        <h1>{sheet.infinitive}</h1>
        <p className="lede">
          {mode === "imparfait" ? "The imparfait test is finished." : "The four questions are finished."}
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
        {sheet.infinitive} · {questionLabel(question)}
      </p>
      <h1>Test</h1>
      {mode === "test" ? (
        <ol className="question-steps" aria-label="Test questions">
          {FOUR_QUESTIONS.map((item, index) => (
            <li key={item.id} className={index === questionIndex ? "on" : undefined}>
              {index + 1} {item.label}
            </li>
          ))}
        </ol>
      ) : null}
      <p className="lede">
        {questionNumber ? `Question ${questionNumber} of 4. ` : ""}
        {questionLabel(question)}
        {card.subject ? ` · ${card.subject}` : ""}. {styleLabel(card)}.
      </p>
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
