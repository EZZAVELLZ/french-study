"use client";

import { useState } from "react";
import { cardsForQuizLevel, QUIZ_LEVELS, shuffleCards, weeksForQuizLevel, type QuizCard, type QuizLevel } from "@/data/quiz";
import { SpeakButton } from "./SpeakButton";

export function QuizDeck() {
  const [level, setLevel] = useState<QuizLevel | null>(null);
  const [deck, setDeck] = useState<QuizCard[]>([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  function start(nextLevel: QuizLevel) {
    setLevel(nextLevel);
    setDeck(shuffleCards(cardsForQuizLevel(nextLevel)));
    setIndex(0);
    setRevealed(false);
  }

  function nextCard() {
    setRevealed(false);
    setIndex((value) => value + 1);
  }

  if (!level) {
    return (
      <main className="book">
        <p className="kicker">Flashcards</p>
        <h1>Quiz</h1>
        <p className="lede">
          Choose a level. The cards mix vocabulary and sentences from the weeks at that level, and the order is shuffled.
        </p>
        <div className="row">
          {QUIZ_LEVELS.map((item) => (
            <button key={item} className="btn" type="button" onClick={() => start(item)}>
              {item}
            </button>
          ))}
        </div>
        <p className="muted small" style={{ marginTop: 16 }}>
          A1 uses weeks labelled A1 and A1/A2. A2 uses A2, A1/A2, and A2/B1. B1 uses B1 and A2/B1. There is no B2 level.
        </p>
      </main>
    );
  }

  const card = deck[index];
  const weeks = weeksForQuizLevel(level);

  if (!card) {
    return (
      <main className="book">
        <p className="kicker">Quiz · {level}</p>
        <h1>Deck finished</h1>
        <p className="lede">You have seen every card for {level}.</p>
        <div className="row">
          <button className="btn" type="button" onClick={() => start(level)}>
            Shuffle again
          </button>
          <button className="btn ghost" type="button" onClick={() => setLevel(null)}>
            Choose another level
          </button>
        </div>
      </main>
    );
  }

  const frenchFirst = card.kind === "vocab" || card.startsInFrench;

  return (
    <main className="book">
      <p className="kicker">
        Quiz · {level} · card {index + 1} of {deck.length}
      </p>
      <h1>{card.kind === "vocab" ? "Vocabulary" : "Sentence"}</h1>
      <p className="lede">
        Weeks {weeks[0]}–{weeks[weeks.length - 1]} at this level. Reveal the card, then go to the next one.
      </p>
      <article className="card flash">
        <div className="badge">
          Week {card.week} · {card.kind === "vocab" ? "Vocabulary" : "Sentence"}
        </div>
        {frenchFirst ? (
          <>
            <div className="french">{card.french}</div>
            <div className="row">
              <SpeakButton text={card.french} label={card.kind === "vocab" ? "Hear the word" : "Hear the sentence"} />
            </div>
            {revealed ? <p className="muted">{card.english}</p> : null}
          </>
        ) : (
          <>
            <p className="sentence-fr">{card.english}</p>
            {!revealed ? <p className="muted small">Try the French, then reveal it.</p> : null}
            {revealed ? (
              <>
                <div className="french">{card.french}</div>
                <div className="row">
                  <SpeakButton text={card.french} label="Hear the sentence" />
                </div>
              </>
            ) : null}
          </>
        )}
        <div className="row">
          {!revealed ? (
            <button className="btn ghost" type="button" onClick={() => setRevealed(true)}>
              {frenchFirst ? "Show English" : "Show French"}
            </button>
          ) : null}
          <button className="btn" type="button" onClick={nextCard}>
            Next card
          </button>
        </div>
      </article>
      <p style={{ marginTop: 16 }}>
        <button className="btn ghost" type="button" onClick={() => setLevel(null)}>
          Choose another level
        </button>
      </p>
    </main>
  );
}
