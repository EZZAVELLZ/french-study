"use client";

import { useState } from "react";
import type { LessonRow, LessonSection } from "@/data/day-lessons";
import { FrenchText } from "./WeekFrench";

function EnglishCell({ row }: { row: LessonRow }) {
  return (
    <div className="phrase-en" lang="en">
      {row.en}
      {row.note ? <span className="phrase-note"> ({row.note})</span> : null}
    </div>
  );
}

function FrenchCell({ row }: { row: LessonRow }) {
  return (
    <div className="phrase-fr" lang="fr">
      <FrenchText text={row.fr} />
    </div>
  );
}

function Translations({ row }: { row: LessonRow }) {
  const [open, setOpen] = useState(false);
  if (!row.direct && !row.natural) return null;
  return (
    <div className="phrase-translations">
      <button type="button" className="btn ghost" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Hide translations" : "Show translations"}
      </button>
      {open ? (
        <div className="translations">
          {row.direct ? (
            <div>
              <span className="translation-label">Direct translation:</span> <span lang="en">{row.direct}</span>
            </div>
          ) : null}
          {row.natural ? (
            <div>
              <span className="translation-label">Natural translation:</span> <span lang="en">{row.natural}</span>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function LessonSectionView({ section }: { section: LessonSection }) {
  const [open, setOpen] = useState(false);
  const hasTranslations = section.rows.some((row) => row.direct || row.natural);
  return (
    <section className="phrase-section">
      <h2 className="phrase-heading">{section.title}</h2>
      <div className="phrase-table">
        {section.rows.map((row) => (
          <div className="phrase-row" key={row.id}>
            <EnglishCell row={row} />
            <FrenchCell row={row} />
            {open && (row.direct || row.natural) ? (
              <div className="translations phrase-translations">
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
      {hasTranslations ? (
        <button type="button" className="btn ghost phrase-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Hide translations" : "Show translations"}
        </button>
      ) : null}
    </section>
  );
}

export function PhraseLesson({ sections }: { sections: LessonSection[] }) {
  return (
    <div className="phrase-lesson">
      <p className="lede">
        Read each line from the short phrase to the longer sentence. English is on the left and French is on the right.
        Direct and natural translations stay closed until you ask for them.
      </p>
      {sections.map((section) => (
        <LessonSectionView key={section.title} section={section} />
      ))}
    </div>
  );
}

function ReviewRow({ row, index }: { row: LessonRow; index: number }) {
  const frenchFirst = index % 2 === 1;
  const [shown, setShown] = useState(false);
  return (
    <div className="phrase-row review-row">
      {frenchFirst ? (
        <>
          <div className="phrase-en muted">{shown ? row.en : "Try the English, then reveal it."}</div>
          <FrenchCell row={row} />
        </>
      ) : (
        <>
          <EnglishCell row={row} />
          <div className="phrase-fr">{shown ? <FrenchText text={row.fr} /> : <span className="muted">Try the French, then reveal it.</span>}</div>
        </>
      )}
      {!shown ? (
        <button type="button" className="btn ghost" onClick={() => setShown(true)}>
          {frenchFirst ? "Show English" : "Show French"}
        </button>
      ) : (
        <div className="translations phrase-translations">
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

export function PhraseReview({ rows }: { rows: LessonRow[] }) {
  return (
    <div className="phrase-lesson">
      <p className="lede">
        These sentences come from the learning days just before this review. Try the missing language, then reveal it.
        Direct and natural translations appear after you reveal the answer.
      </p>
      <div className="phrase-table">
        {rows.map((row, index) => (
          <ReviewRow key={row.id} row={row} index={index} />
        ))}
      </div>
    </div>
  );
}
