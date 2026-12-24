"use client";

import { useState } from "react";
import {
  cardsForTense,
  checkTypedAnswer,
  PRACTICE_TENSES,
  type CheckResult,
  type PracticeTense,
  type VerbCard,
} from "@/data/verb-practice";

function tenseLabel(tense: PracticeTense): string {
  return PRACTICE_TENSES.find((item) => item.id === tense)?.label ?? tense;
}

function styleLabel(card: VerbCard): string {
  if (card.style === "type") return "Type the answer and check it";
  if (card.style === "ending") return card.tense === "passe-compose" ? "Pick the correct endings" : "Pick the correct ending";
  return "Choose the full form";
}

export function VerbPractice() {
  const [tense, setTense] = useState<PracticeTense | null>(null);
  const [deck, setDeck] = useState<VerbCard[]>([]);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [ending, setEnding] = useState<string | null>(null);
  const [aux, setAux] = useState<string | null>(null);
  const [participle, setParticiple] = useState<string | null>(null);
  const [choice, setChoice] = useState<string | null>(null);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [shown, setShown] = useState("");

  const card = deck[index];

  function start(next: PracticeTense) {
    setTense(next);
    setDeck(cardsForTense(next));
    setIndex(0);
    resetAnswer();
  }

  function resetAnswer() {
    setTyped("");
    setEnding(null);
    setAux(null);
    setParticiple(null);
    setChoice(null);
    setResult(null);
    setShown("");
  }

  function nextCard() {
    if (index + 1 >= deck.length && tense) {
      setDeck(cardsForTense(tense));
      setIndex(0);
    } else {
      setIndex((value) => value + 1);
    }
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

  if (!tense) {
    return (
      <main className="book">
        <p className="kicker">Conjugation</p>
        <h1>Verbs</h1>
        <p className="lede">
          Choose a tense. The cards then drill that tense only: regular -er, -ir and -re verbs, the twenty irregular
          verbs, and their families. Each card uses one subject: je, tu, il/elle/on, nous, vous, or ils/elles. Passé
          composé cards also ask elle and elles, so the past participle can agree.
        </p>
        <div className="row">
          {PRACTICE_TENSES.map((item) => (
            <button key={item.id} className="btn" type="button" onClick={() => start(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
        <p className="muted small" style={{ marginTop: 16 }}>
          Future means the futur simple, such as je parlerai. A typed answer needs the right form. If only the accents
          differ, the card says it was close and shows the correct spelling.
        </p>
      </main>
    );
  }

  if (!card) {
    return (
      <main className="book">
        <h1>Verbs</h1>
        <p>Preparing the cards.</p>
      </main>
    );
  }

  const answered = result !== null;

  return (
    <main className="book">
      <p className="kicker">{tenseLabel(tense)}</p>
      <h1>Verbs</h1>
      <p className="lede">
        Card {index + 1} of {deck.length}. {styleLabel(card)}.
      </p>
      <div className="row" style={{ marginBottom: 16 }}>
        {PRACTICE_TENSES.map((item) => (
          <button
            key={item.id}
            className={item.id === tense ? "btn" : "btn ghost"}
            type="button"
            onClick={() => start(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <section className="card flash">
        <p className="muted small">{card.infinitive}</p>
        <p className="french">{card.prompt}</p>
        {card.style === "type" ? (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!answered) checkType();
            }}
          >
            <label className="small" htmlFor="verb-answer">
              Type the full form, including the subject.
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
                  key={option}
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
                  key={option}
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
        {result === "close" ? (
          <p className="feedback close">Close. The accents differ. The correct spelling is {shown}.</p>
        ) : null}
        {result === "wrong" ? <p className="feedback bad">Not yet. The correct form is {shown}.</p> : null}
        {answered && card.note ? <p className="muted small">{card.note}</p> : null}
        {answered ? (
          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn" type="button" onClick={nextCard}>
              Next card
            </button>
          </div>
        ) : null}
      </section>
    </main>
  );
}
