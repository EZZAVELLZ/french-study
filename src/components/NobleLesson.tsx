"use client";

import { useState } from "react";
import type { NobleRow, NobleWord } from "@/data/noble-lessons";
import { FrenchText } from "./WeekFrench";

function EnglishCell({ row }: { row: NobleRow }) {
  return (
    <div className="noble-en" lang="en">
      {row.en}
      {row.note ? <span className="noble-note"> ({row.note})</span> : null}
    </div>
  );
}

function FrenchCell({ row }: { row: NobleRow }) {
  return (
    <div className="noble-fr" lang="fr">
      <FrenchText text={row.fr} /> <span className="noble-pron">({row.pronunciation})</span>
    </div>
  );
}

export function NobleTeaching({ rows }: { rows: NobleRow[] }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="noble-section" id="teaching">
      <h2>Teaching rows</h2>
      <p className="lede">
        French is on the left, with a simple pronunciation guide in parentheses. English is on the right. Direct and
        natural translations stay closed until you ask for them.
      </p>
      <div className="noble-table">
        {rows.map((row) => (
          <div className="noble-row" key={row.id}>
            <FrenchCell row={row} />
            <EnglishCell row={row} />
            {open ? (
              <div className="translations noble-translations">
                {row.direct ? (
                  <div>
                    <span className="translation-label">Direct translation:</span> <span lang="en">{row.direct}</span>
                  </div>
                ) : null}
                <div>
                  <span className="translation-label">Natural translation:</span>{" "}
                  <span lang="en">{row.natural ?? row.en}</span>
                </div>
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <button type="button" className="btn ghost phrase-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Hide translations" : "Show translations"}
      </button>
    </section>
  );
}

function PracticeRow({ row }: { row: NobleRow }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="noble-row noble-practice-row">
      <div className="noble-fr">
        {shown ? (
          <>
            <FrenchText text={row.fr} /> <span className="noble-pron">({row.pronunciation})</span>
          </>
        ) : (
          <span className="muted">Try the French, then reveal it.</span>
        )}
      </div>
      <EnglishCell row={row} />
      {!shown ? (
        <button type="button" className="btn ghost" onClick={() => setShown(true)}>
          Show French
        </button>
      ) : (
        <div className="translations noble-translations">
          {row.direct ? (
            <div>
              <span className="translation-label">Direct translation:</span> <span lang="en">{row.direct}</span>
            </div>
          ) : null}
          <div>
            <span className="translation-label">Natural translation:</span> <span lang="en">{row.natural ?? row.en}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function NoblePractice({ rows }: { rows: NobleRow[] }) {
  return (
    <section className="noble-section" id="practice">
      <h2>Reverse practice</h2>
      <p className="lede">Now enjoy yourself doing it the other way round. Read the English, try the French, then reveal it.</p>
      <div className="noble-table">
        {rows.map((row) => (
          <PracticeRow key={row.id} row={row} />
        ))}
      </div>
    </section>
  );
}

export function NobleWordList({ words }: { words: NobleWord[] }) {
  return (
    <section className="noble-section" id="words">
      <h2>Word list</h2>
      <p className="lede">French, pronunciation and English for the words on this page.</p>
      <div className="noble-table">
        {words.map((word) => (
          <div className="noble-row" key={word.id}>
            <div className="noble-fr" lang="fr">
              <FrenchText text={word.french} /> <span className="noble-pron">({word.pronunciation})</span>
              {word.recycledFrom ? <span className="noble-note"> · from Week {word.recycledFrom}</span> : null}
            </div>
            <div className="noble-en" lang="en">
              {word.english}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
