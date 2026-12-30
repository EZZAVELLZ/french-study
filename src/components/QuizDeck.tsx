"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  buildQuiz, cardsForQuizLevel, QUIZ_LEVELS,
  type QuizCard, type QuizLevel,
} from "@/data/quiz";
import { checkTranslation, type CheckResult } from "@/data/quiz-check";
import { translationsForWeek, type WeekTranslations } from "@/data/week-translations";
import { weekTitle } from "@/data/catalog";
import { SpeakButton } from "./SpeakButton";
import { FrenchText, WeekFrenchProvider } from "./WeekFrench";

const SEEN_KEY = "ezra-french-study-sentence-quiz-seen";
const PAGE = 5;

function readSeen(): Set<string> {
  try {
    const value = JSON.parse(window.localStorage.getItem(SEEN_KEY) ?? "[]");
    return new Set(Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : []);
  } catch {
    return new Set();
  }
}

function saveSeen(seen: Set<string>) {
  try {
    window.localStorage.setItem(SEEN_KEY, JSON.stringify([...seen]));
  } catch {
    // The quiz still works when browser storage is unavailable.
  }
}

type Result = Exclude<CheckResult, "empty"> | "skipped";

type CardState = {
  answer: string;
  result: Result | null;
  selfCorrect: boolean;
  error: string;
};

const EMPTY_CARD: CardState = { answer: "", result: null, selfCorrect: false, error: "" };

function QuizQuestion({
  card,
  number,
  total,
  translations,
  state,
  onChange,
}: {
  card: QuizCard;
  number: number;
  total: number;
  translations: Record<number, WeekTranslations>;
  state: CardState;
  onChange: (next: CardState) => void;
}) {
  const frenchFirst = card.startsInFrench;
  const paragraph = card.kind === "paragraph";
  const translation = translations[card.week]?.[card.french];
  const direct = card.direct ?? translation?.[0];
  const natural = card.kind === "paragraph" ? card.english : translation?.[1] ?? card.english;
  const fieldId = `quiz-answer-${card.id}-${number}`;

  function submit(event: FormEvent) {
    event.preventDefault();
    if (state.result) return;
    const checked = frenchFirst
      ? checkTranslation(state.answer, natural, [card.english], "en")
      : checkTranslation(state.answer, card.french, card.alternatives ?? [], "fr");
    if (checked === "empty") {
      onChange({
        ...state,
        error: frenchFirst ? "Write your English translation before checking." : "Write your French translation before checking.",
      });
      return;
    }
    onChange({ ...state, error: "", result: checked });
  }

  return (
    <article className="card quiz-card">
      <div className="badge">
        Question {number} of {total} · {weekTitle(card.week)} · {paragraph ? "Paragraph" : "Sentence"}
      </div>
      <h2>{frenchFirst ? "Translate into English" : "Translate into French"}</h2>
      <div className="quiz-prompt" lang={frenchFirst ? "fr" : "en"}>
        {frenchFirst ? <FrenchText text={card.french} /> : natural}
      </div>
      {frenchFirst ? (
        <div className="row">
          <SpeakButton text={card.french} label={paragraph ? "Hear the paragraph" : "Hear the sentence"} />
        </div>
      ) : null}

      <form onSubmit={submit} noValidate>
        <label htmlFor={fieldId} className="quiz-label">
          {frenchFirst ? "Your English translation" : "Your French translation"}
        </label>
        {paragraph ? (
          <textarea
            id={fieldId}
            className="verb-input"
            lang={frenchFirst ? "en" : "fr"}
            rows={4}
            value={state.answer}
            readOnly={state.result !== null}
            onChange={(event) => onChange({ ...state, answer: event.target.value, error: "" })}
            autoCapitalize="sentences"
            autoComplete="off"
            spellCheck={false}
          />
        ) : (
          <input
            id={fieldId}
            className="verb-input"
            type="text"
            lang={frenchFirst ? "en" : "fr"}
            value={state.answer}
            readOnly={state.result !== null}
            onChange={(event) => onChange({ ...state, answer: event.target.value, error: "" })}
            autoCapitalize="sentences"
            autoComplete="off"
            spellCheck={false}
          />
        )}
        {state.error ? <p className="feedback bad" role="alert">{state.error}</p> : null}
        {!state.result ? (
          <div className="row quiz-actions">
            <button className="btn" type="submit">Check answer</button>
            <button className="btn ghost" type="button" onClick={() => onChange({ ...state, result: "skipped", error: "" })}>Skip question</button>
          </div>
        ) : null}
      </form>

      {state.result ? (
        <section className="quiz-result" aria-live="polite">
          <p className={`feedback ${state.result === "correct" || state.result === "alternative" || state.selfCorrect ? "ok" : state.result === "accents" ? "close" : "bad"}`}>
            {state.selfCorrect
              ? "Counted as correct."
              : state.result === "skipped"
                ? "Skipped."
                : state.result === "correct"
                  ? "Correct!"
                  : state.result === "alternative"
                    ? "Correct! Your translation is an accepted alternative."
                    : state.result === "accents"
                      ? "Very close. Check the accents against the model answer."
                      : "Your answer differs from the model answer. Compare the two below."}
          </p>
          <h3>Model answer</h3>
          <div className="quiz-model" lang="fr"><FrenchText text={card.french} /></div>
          <div className="row">
            <SpeakButton text={card.french} label={paragraph ? "Hear the paragraph" : "Hear the sentence"} />
          </div>
          <div className="translations">
            {direct ? <div><span className="translation-label">Direct translation:</span> <span lang="en">{direct}</span></div> : null}
            <div><span className="translation-label">Natural translation:</span> <span lang="en">{natural}</span></div>
          </div>
          {card.vocabulary.length ? (
            <div className="quiz-vocab">
              <strong>Vocabulary</strong>
              <ul>
                {card.vocabulary.map((item) => (
                  <li key={item.french}><span lang="fr">{item.french}</span> — {item.english}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {(state.result === "incorrect" || state.result === "accents") && !state.selfCorrect ? (
            <div className="quiz-actions">
              <p className="muted small">Another translation can also be correct. If yours has the same meaning, you can count it as correct.</p>
              <button className="btn ghost" type="button" onClick={() => onChange({ ...state, selfCorrect: true })}>Count my answer as correct</button>
            </div>
          ) : null}
        </section>
      ) : null}
    </article>
  );
}

export function QuizDeck() {
  const [level, setLevel] = useState<QuizLevel | null>(null);
  const [length, setLength] = useState(10);
  const [deck, setDeck] = useState<QuizCard[]>([]);
  const [page, setPage] = useState(0);
  const [states, setStates] = useState<Record<string, CardState>>({});
  const [translations, setTranslations] = useState<Record<number, WeekTranslations>>({});
  const [session, setSession] = useState(0);

  const pageCards = deck.slice(page * PAGE, page * PAGE + PAGE);

  useEffect(() => {
    const needed = [...new Set(pageCards.filter((card) => card.kind === "sentence").map((card) => card.week))];
    const missing = needed.filter((week) => !translations[week]);
    if (!missing.length) return;
    let active = true;
    Promise.all(missing.map(async (week) => [week, await translationsForWeek(week)] as const))
      .then((loaded) => {
        if (active) setTranslations((prev) => ({ ...prev, ...Object.fromEntries(loaded) }));
      })
      .catch(() => {});
    return () => { active = false; };
  }, [pageCards, translations]);

  function remember(cards: QuizCard[]) {
    const seen = readSeen();
    for (const current of cards) {
      const all = cardsForQuizLevel(level!);
      const remaining = all.filter((card) => card.kind === current.kind && !seen.has(card.id));
      if (remaining.length === 0) {
        for (const card of all) if (card.kind === current.kind) seen.delete(card.id);
      }
      seen.add(current.id);
    }
    saveSeen(seen);
  }

  async function start(nextLevel: QuizLevel) {
    const seen = readSeen();
    const all = cardsForQuizLevel(nextLevel);
    for (const kind of ["sentence", "paragraph"] as const) {
      const group = all.filter((card) => card.kind === kind);
      if (group.every((card) => seen.has(card.id))) group.forEach((card) => seen.delete(card.id));
    }
    saveSeen(seen);
    const quizLength = length > 0 && length < PAGE ? PAGE : length;
    const nextDeck = buildQuiz(nextLevel, quizLength, seen, deck);
    const needed = [...new Set(nextDeck.filter((card) => card.kind === "sentence").map((card) => card.week))];
    try {
      const loaded = await Promise.all(needed.map(async (week) => [week, await translationsForWeek(week)] as const));
      setTranslations((prev) => ({ ...prev, ...Object.fromEntries(loaded) }));
    } catch {
      // The original English translation remains available if loading fails.
    }
    setDeck(nextDeck);
    setLevel(nextLevel);
    setPage(0);
    setStates({});
    setSession((value) => value + 1);
  }

  function cardState(card: QuizCard): CardState {
    return states[`${session}-${card.id}`] ?? EMPTY_CARD;
  }

  function scoreOf(cards: QuizCard[]): number {
    return cards.filter((card) => {
      const state = cardState(card);
      return state.selfCorrect || state.result === "correct" || state.result === "alternative";
    }).length;
  }

  if (!level) {
    return (
      <main className="book">
        <p className="kicker">Translation practice</p>
        <h1>Quiz</h1>
        <p className="lede">
          Choose a level to translate a mix of sentences and short paragraphs. Five questions stay on the screen at a time.
          Questions go in both directions, use and reuse the vocabulary for that level, and appear in a new random order each time.
        </p>
        <div className="quiz-length">
          <label htmlFor="quiz-length">Number of questions</label>
          <select id="quiz-length" value={length} onChange={(event) => setLength(Number(event.target.value))}>
            <option value={10}>10 questions</option>
            <option value={20}>20 questions</option>
            <option value={0}>All questions for this level</option>
          </select>
        </div>
        <div className="row">
          {QUIZ_LEVELS.map((item) => (
            <button key={item} className="btn" type="button" onClick={() => start(item)}>
              {item}
            </button>
          ))}
        </div>
        <p className="muted small" style={{ marginTop: 16 }}>
          A1 uses weeks 1–2, A2 uses weeks 2–6, and B1 uses weeks 6–20. New quizzes give priority to questions
          you have not practised yet, so you can work through all the vocabulary for your level.
        </p>
      </main>
    );
  }

  if (!deck.length || page * PAGE >= deck.length) {
    return (
      <main className="book">
        <p className="kicker">Quiz · {level}</p>
        <h1>Quiz finished</h1>
        <p className="lede">You answered {scoreOf(deck)} out of {deck.length} questions correctly.</p>
        <div className="row">
          <button className="btn" type="button" onClick={() => start(level)}>Start a new quiz</button>
          <button className="btn ghost" type="button" onClick={() => setLevel(null)}>Choose another level</button>
        </div>
      </main>
    );
  }

  const pageDone = pageCards.every((card) => cardState(card).result !== null);

  return (
    <WeekFrenchProvider translations={{}}>
      <main className="book quiz-page">
        <p className="kicker">Quiz · {level} · questions {page * PAGE + 1}–{page * PAGE + pageCards.length} of {deck.length}</p>
        <h1>Quiz</h1>
        <p className="lede">Five questions are on this page. Check each one, then continue.</p>
        <div className="question-stack">
          {pageCards.map((card, index) => (
            <QuizQuestion
              key={`${session}-${card.id}`}
              card={card}
              number={page * PAGE + index + 1}
              total={deck.length}
              translations={translations}
              state={cardState(card)}
              onChange={(next) => setStates((current) => ({ ...current, [`${session}-${card.id}`]: next }))}
            />
          ))}
        </div>
        {pageDone ? (
          <div className="row quiz-actions" style={{ marginTop: 16 }}>
            <button
              className="btn"
              type="button"
              onClick={() => {
                remember(pageCards);
                setPage((value) => value + 1);
              }}
            >
              {page * PAGE + pageCards.length >= deck.length ? "Finish quiz" : "Next five questions"}
            </button>
          </div>
        ) : null}
        <p style={{ marginTop: 16 }}>
          <button className="btn ghost" type="button" onClick={() => setLevel(null)}>Choose another level</button>
        </p>
      </main>
    </WeekFrenchProvider>
  );
}
