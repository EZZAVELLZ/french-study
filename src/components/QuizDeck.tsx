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

export function QuizDeck() {
  const [level, setLevel] = useState<QuizLevel | null>(null);
  const [length, setLength] = useState(10);
  const [deck, setDeck] = useState<QuizCard[]>([]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [selfCorrect, setSelfCorrect] = useState(false);
  const [error, setError] = useState("");
  const [score, setScore] = useState(0);
  const [translations, setTranslations] = useState<Record<number, WeekTranslations>>({});
  const [session, setSession] = useState(0);

  const card = deck[index];

  useEffect(() => {
    if (!card || translations[card.week] || card.kind === "paragraph") return;
    let active = true;
    const week = card.week;
    translationsForWeek(week).then((t) => {
      if (active) setTranslations((prev) => ({ ...prev, [week]: t }));
    }).catch(() => {});
    return () => { active = false; };
  }, [card, translations]);

  function remember(current: QuizCard, all: QuizCard[]) {
    const seen = readSeen();
    const remaining = all.filter((c) => c.kind === current.kind && !seen.has(c.id));
    if (remaining.length === 0) {
      for (const c of all) if (c.kind === current.kind) seen.delete(c.id);
    }
    seen.add(current.id);
    saveSeen(seen);
  }

  async function start(nextLevel: QuizLevel) {
    const seen = readSeen();
    const all = cardsForQuizLevel(nextLevel);
    // Once every question of a kind has been practised, begin a new cycle.
    for (const kind of ["sentence", "paragraph"] as const) {
      const group = all.filter((c) => c.kind === kind);
      if (group.every((c) => seen.has(c.id))) group.forEach((c) => seen.delete(c.id));
    }
    saveSeen(seen);
    const nextDeck = buildQuiz(nextLevel, length, seen, deck);
    const needed = [...new Set(nextDeck.filter((c) => c.kind === "sentence").map((c) => c.week))];
    try {
      const loaded = await Promise.all(needed.map(async (week) => [week, await translationsForWeek(week)] as const));
      setTranslations((prev) => ({ ...prev, ...Object.fromEntries(loaded) }));
    } catch {
      // The original English translation remains available if loading fails.
    }
    setDeck(nextDeck);
    setLevel(nextLevel);
    setIndex(0);
    setAnswer("");
    setResult(null);
    setSelfCorrect(false);
    setError("");
    setScore(0);
    setSession((s) => s + 1);
  }

  if (!level) {
    return (
      <main className="book">
        <p className="kicker">Translation practice</p>
        <h1>Quiz</h1>
        <p className="lede">
          Choose a level to translate a mix of sentences and short paragraphs. Questions go in both directions,
          use and reuse the vocabulary for that level, and appear in a new random order each time.
        </p>
        <div className="quiz-length">
          <label htmlFor="quiz-length">Number of questions</label>
          <select id="quiz-length" value={length} onChange={(e) => setLength(Number(e.target.value))}>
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

  if (!card) {
    return (
      <main className="book">
        <p className="kicker">Quiz · {level}</p>
        <h1>Quiz finished</h1>
        <p className="lede">You answered {score} out of {deck.length} questions correctly.</p>
        <div className="row">
          <button className="btn" type="button" onClick={() => start(level)}>Start a new quiz</button>
          <button className="btn ghost" type="button" onClick={() => setLevel(null)}>Choose another level</button>
        </div>
      </main>
    );
  }

  const current = card;
  const frenchFirst = current.startsInFrench;
  const paragraph = current.kind === "paragraph";
  const translation = translations[current.week]?.[current.french];
  const direct = current.direct ?? translation?.[0];
  const natural = current.kind === "paragraph" ? current.english : translation?.[1] ?? current.english;

  function submit(event: FormEvent) {
    event.preventDefault();
    if (result) return;
    const checked = frenchFirst
      ? checkTranslation(answer, natural, [current.english], "en")
      : checkTranslation(answer, current.french, current.alternatives ?? [], "fr");
    if (checked === "empty") {
      setError(frenchFirst ? "Write your English translation before checking." : "Write your French translation before checking.");
      return;
    }
    setError("");
    setResult(checked);
    if (checked === "correct" || checked === "alternative") setScore((s) => s + 1);
  }

  function nextCard() {
    remember(current, cardsForQuizLevel(level!));
    setIndex((value) => value + 1);
    setAnswer("");
    setResult(null);
    setSelfCorrect(false);
    setError("");
  }

  return (
    <WeekFrenchProvider translations={{}}>
      <main className="book quiz-page">
        <p className="kicker">Quiz · {level} · question {index + 1} of {deck.length}</p>
        <h1>{frenchFirst ? "Translate into English" : "Translate into French"}</h1>
        <article className="card quiz-card" key={`${session}-${index}`}>
          <div className="badge">
            {weekTitle(current.week)} · {paragraph ? "Paragraph" : "Sentence"}
          </div>
          <div className="quiz-prompt" lang={frenchFirst ? "fr" : "en"}>
            {frenchFirst ? <FrenchText text={current.french} /> : natural}
          </div>
          {frenchFirst ? (
            <div className="row">
              <SpeakButton text={current.french} label={paragraph ? "Hear the paragraph" : "Hear the sentence"} />
            </div>
          ) : null}

          <form onSubmit={submit} noValidate>
            <label htmlFor="quiz-answer" className="quiz-label">
              {frenchFirst ? "Your English translation" : "Your French translation"}
            </label>
            {paragraph ? (
              <textarea
                id="quiz-answer"
                className="verb-input"
                lang={frenchFirst ? "en" : "fr"}
                rows={5}
                value={answer}
                readOnly={result !== null}
                onChange={(e) => { setAnswer(e.target.value); setError(""); }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "quiz-error" : undefined}
                autoCapitalize="sentences"
                autoComplete="off"
                spellCheck={false}
              />
            ) : (
              <input
                id="quiz-answer"
                className="verb-input"
                type="text"
                lang={frenchFirst ? "en" : "fr"}
                value={answer}
                readOnly={result !== null}
                onChange={(e) => { setAnswer(e.target.value); setError(""); }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "quiz-error" : undefined}
                autoCapitalize="sentences"
                autoComplete="off"
                spellCheck={false}
              />
            )}
            {error ? <p id="quiz-error" className="feedback bad" role="alert">{error}</p> : null}
            {!result ? (
              <div className="row quiz-actions">
                <button className="btn" type="submit">Check answer</button>
                <button className="btn ghost" type="button" onClick={nextCard}>Skip question</button>
              </div>
            ) : null}
          </form>

          {result ? (
            <section className="quiz-result" aria-live="polite">
              <p className={`feedback ${result === "correct" || result === "alternative" || selfCorrect ? "ok" : result === "accents" ? "close" : "bad"}`}>
                {selfCorrect
                  ? "Counted as correct."
                  : result === "correct"
                    ? "Correct!"
                    : result === "alternative"
                      ? "Correct! Your translation is an accepted alternative."
                      : result === "accents"
                        ? "Very close. Check the accents against the model answer."
                        : "Your answer differs from the model answer. Compare the two below."}
              </p>
              <h2>Model answer</h2>
              <div className="quiz-model" lang="fr"><FrenchText text={current.french} /></div>
              <div className="row">
                <SpeakButton text={current.french} label={paragraph ? "Hear the paragraph" : "Hear the sentence"} />
              </div>
              <div className="translations">
                {direct ? <div><span className="translation-label">Direct translation:</span> <span lang="en">{direct}</span></div> : null}
                <div><span className="translation-label">Natural translation:</span> <span lang="en">{natural}</span></div>
              </div>
              {current.vocabulary.length ? (
                <div className="quiz-vocab">
                  <strong>Vocabulary</strong>
                  <ul>
                    {current.vocabulary.map((v) => (
                      <li key={v.french}><span lang="fr">{v.french}</span> — {v.english}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {(result === "incorrect" || result === "accents") && !selfCorrect ? (
                <div className="quiz-actions">
                  <p className="muted small">Another translation can also be correct. If yours has the same meaning, you can count it as correct.</p>
                  <button className="btn ghost" type="button" onClick={() => {
                    setSelfCorrect(true);
                    setScore((s) => s + 1);
                  }}>Count my answer as correct</button>
                </div>
              ) : null}
              <div className="row quiz-actions">
                <button className="btn" type="button" onClick={nextCard}>
                  {index + 1 === deck.length ? "Finish quiz" : "Next question"}
                </button>
              </div>
            </section>
          ) : null}
        </article>
        <p style={{ marginTop: 16 }}>
          <button className="btn ghost" type="button" onClick={() => setLevel(null)}>Choose another level</button>
        </p>
      </main>
    </WeekFrenchProvider>
  );
}
