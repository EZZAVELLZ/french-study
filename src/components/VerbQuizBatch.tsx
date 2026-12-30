"use client";

import { useEffect, useState } from "react";
import { checkTypedAnswer, type CheckResult, type VerbCard } from "@/data/verb-practice";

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

function VerbQuestion({
  card,
  number,
  onAnswered,
}: {
  card: VerbCard;
  number: number;
  onAnswered: () => void;
}) {
  const [typed, setTyped] = useState("");
  const [ending, setEnding] = useState<string | null>(null);
  const [aux, setAux] = useState<string | null>(null);
  const [participle, setParticiple] = useState<string | null>(null);
  const [choice, setChoice] = useState<string | null>(null);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [shown, setShown] = useState("");
  const answered = result !== null;

  function mark(next: CheckResult, correct: string) {
    setResult(next);
    setShown(correct);
    onAnswered();
  }

  return (
    <article className="card quiz-card">
      <p className="kicker">Question {number}</p>
      <p className="muted small">{card.infinitive}{card.subject ? ` · ${card.subject}` : ""}</p>
      <p className="french">{card.prompt}</p>
      <EnglishReveal text={card.english} id={`en-${card.id}-${number}`} />

      {card.style === "type" ? (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (answered) return;
            const checked = checkTypedAnswer(typed, card.accepted);
            mark(checked.result, checked.shown);
          }}
        >
          <label className="small" htmlFor={`verb-${card.id}-${number}`}>
            {card.question === "participle" ? "Type the past participle." : "Type the full form, including the subject."}
          </label>
          <input
            id={`verb-${card.id}-${number}`}
            className="verb-input"
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
            disabled={answered}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
          {!answered ? (
            <div className="row" style={{ marginTop: 12 }}>
              <button className="btn" type="submit" disabled={typed.trim().length === 0}>Check</button>
            </div>
          ) : null}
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
          {!answered ? (
            <div className="row" style={{ marginTop: 12 }}>
              <button
                className="btn"
                type="button"
                disabled={!ending || !card.ending}
                onClick={() => mark(ending === card.ending ? "right" : "wrong", card.preferred)}
              >
                Check
              </button>
            </div>
          ) : null}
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
          <p className="small" style={{ marginTop: 12 }}>Past participle</p>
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
          {!answered ? (
            <div className="row" style={{ marginTop: 12 }}>
              <button
                className="btn"
                type="button"
                disabled={!aux || !participle || !card.aux || !card.acceptedParticiples}
                onClick={() => {
                  const ok = aux === card.aux && Boolean(participle && card.acceptedParticiples?.includes(participle));
                  mark(ok ? "right" : "wrong", card.preferred);
                }}
              >
                Check
              </button>
            </div>
          ) : null}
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
                onClick={() => {
                  setChoice(option);
                  mark(card.accepted.includes(option) ? "right" : "wrong", card.preferred);
                }}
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
    </article>
  );
}

export function VerbQuizBatch({
  cards,
  startNumber,
  onComplete,
}: {
  cards: VerbCard[];
  startNumber: number;
  onComplete: () => void;
}) {
  const [answered, setAnswered] = useState(0);

  useEffect(() => {
    setAnswered(0);
  }, [cards]);

  return (
    <div className="question-stack">
      {cards.map((card, index) => (
        <VerbQuestion
          key={`${card.id}-${startNumber + index}`}
          card={card}
          number={startNumber + index}
          onAnswered={() => setAnswered((value) => value + 1)}
        />
      ))}
      {answered >= cards.length ? (
        <div className="row">
          <button className="btn" type="button" onClick={onComplete}>
            {cards.length < 5 ? "Continue" : "Next questions"}
          </button>
        </div>
      ) : (
        <p className="muted small">{answered} of {cards.length} answered on this page.</p>
      )}
    </div>
  );
}
